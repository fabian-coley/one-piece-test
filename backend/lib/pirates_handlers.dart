import 'dart:convert';

import 'package:shelf/shelf.dart';
import 'package:uuid/uuid.dart';

import 'package:bounty_backend/couchdb.dart';

const _uuid = Uuid();

const _dbName = 'bounty_pirates';

/// Convierte documento CouchDB a formato API (id en lugar de _id, sin _rev en respuesta de lista).
Map<String, dynamic> docToPirate(Map<String, dynamic> doc) {
  final id = doc['_id'] as String? ?? '';
  final rev = doc['_rev'] as String?;
  final map = <String, dynamic>{
    'id': id,
    'name': doc['name'] as String? ?? '',
    'avatarUrl': doc['avatarUrl'] as String? ?? '',
    'bounty': (doc['bounty'] is int) ? doc['bounty'] as int : int.tryParse(doc['bounty']?.toString() ?? '0') ?? 0,
    'createdAt': (doc['createdAt'] is int) ? doc['createdAt'] as int : int.tryParse(doc['createdAt']?.toString() ?? '0') ?? 0,
    if (doc['wantedReason'] != null) 'wantedReason': doc['wantedReason'] as String?,
  };
  if (rev != null) map['_rev'] = rev;
  return map;
}

Response _jsonResponse(int status, Object? body, {Map<String, String>? extraHeaders}) {
  final headers = <String, String>{
    'Content-Type': 'application/json; charset=utf-8',
    ...?extraHeaders,
  };
  return Response(
    status,
    body: body != null ? jsonEncode(body) : null,
    headers: headers,
  );
}

Response _cors(Response response) {
  return response.change(headers: {
    ...response.headers,
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Origin, Content-Type, Accept',
  });
}

Future<Response> getPirates(CouchDbClient db, Request request) async {
  try {
    final docs = await db.allDocs(_dbName);
    final list = docs.map(docToPirate).toList();
    list.sort((a, b) => ((b['createdAt'] as int?) ?? 0).compareTo((a['createdAt'] as int?) ?? 0));
    return _cors(_jsonResponse(200, list));
  } catch (e, st) {
    print('getPirates: $e\n$st');
    return _cors(_jsonResponse(500, {'error': e.toString()}));
  }
}

Future<Response> postPirate(CouchDbClient db, Request request) async {
  try {
    final body = await request.readAsString();
    final json = jsonDecode(body) as Map<String, dynamic>?;
    if (json == null) return _cors(_jsonResponse(400, {'error': 'Body JSON inválido'}));

    final name = json['name'] as String? ?? '';
    final avatarUrl = json['avatarUrl'] as String? ?? '';
    final bounty = json['bounty'] is int
        ? json['bounty'] as int
        : int.tryParse(json['bounty']?.toString() ?? '0') ?? 0;
    final wantedReason = json['wantedReason'] as String?;

    if (name.isEmpty) return _cors(_jsonResponse(400, {'error': 'name es obligatorio'}));

    final id = _generateId();
    final createdAt = DateTime.now().millisecondsSinceEpoch;

    final doc = {
      'name': name,
      'avatarUrl': avatarUrl,
      'bounty': bounty,
      'createdAt': createdAt,
      if (wantedReason != null && wantedReason.isNotEmpty) 'wantedReason': wantedReason,
    };

    await db.putDoc(_dbName, id, doc);
    final out = docToPirate({
      '_id': id,
      ...doc,
    });
    return _cors(_jsonResponse(201, out));
  } catch (e, st) {
    print('postPirate: $e\n$st');
    return _cors(_jsonResponse(500, {'error': e.toString()}));
  }
}

/// Extrae el id de la ruta /api/pirates/<id>.
String? _pathId(Request request) {
  final segments = request.url.pathSegments;
  if (segments.length >= 3 && segments[0] == 'api' && segments[1] == 'pirates') {
    return segments[2];
  }
  return null;
}

Future<Response> getPirateById(CouchDbClient db, Request request) async {
  final id = _pathId(request);
  if (id == null || id.isEmpty) return _cors(_jsonResponse(400, {'error': 'id requerido'}));

  try {
    final doc = await db.getDoc(_dbName, id);
    if (doc == null) return _cors(_jsonResponse(404, {'error': 'Pirata no encontrado'}));
    return _cors(_jsonResponse(200, docToPirate(doc)));
  } catch (e, st) {
    print('getPirateById: $e\n$st');
    return _cors(_jsonResponse(500, {'error': e.toString()}));
  }
}

Future<Response> deletePirate(CouchDbClient db, Request request) async {
  final id = _pathId(request);
  if (id == null || id.isEmpty) return _cors(_jsonResponse(400, {'error': 'id requerido'}));

  try {
    final doc = await db.getDoc(_dbName, id);
    if (doc == null) return _cors(_jsonResponse(404, {'error': 'Pirata no encontrado'}));
    final rev = doc['_rev'] as String?;
    if (rev == null) return _cors(_jsonResponse(500, {'error': 'Sin _rev'}));
    final ok = await db.deleteDoc(_dbName, id, rev);
    if (!ok) return _cors(_jsonResponse(500, {'error': 'No se pudo eliminar'}));
    return _cors(_jsonResponse(204, null));
  } catch (e, st) {
    print('deletePirate: $e\n$st');
    return _cors(_jsonResponse(500, {'error': e.toString()}));
  }
}

String _generateId() => _uuid.v4();
