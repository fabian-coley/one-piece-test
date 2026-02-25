import 'dart:convert';
import 'dart:io';

import 'package:shelf/shelf.dart';
import 'package:shelf/shelf_io.dart' as io;
import 'package:shelf_router/shelf_router.dart';
import 'package:shelf_cors_headers/shelf_cors_headers.dart';

import 'package:bounty_backend/couchdb.dart';
import 'package:bounty_backend/pirates_handlers.dart';

void main(List<String> args) async {
  final couchUrl = Platform.environment['COUCHDB_URL'] ?? 'http://localhost:5984';
  final couchUser = Platform.environment['COUCHDB_USER'];
  final couchPassword = Platform.environment['COUCHDB_PASSWORD'];
  final port = int.tryParse(Platform.environment['PORT'] ?? '8080') ?? 8080;

  final db = CouchDbClient(
    baseUrl: couchUrl,
    username: couchUser,
    password: couchPassword,
  );

  await db.ensureDatabase('bounty_pirates');

  final router = Router();
  router.get('/api/health', (Request request) {
    return Response.ok(
      jsonEncode({'status': 'ok', 'service': 'bounty-backend'}),
      headers: {'Content-Type': 'application/json'},
    );
  });

  router.get('/api/pirates', (Request r) => getPirates(db, r));
  router.post('/api/pirates', (Request r) => postPirate(db, r));
  router.get('/api/pirates/<id>', (Request r) => getPirateById(db, r));
  router.delete('/api/pirates/<id>', (Request r) => deletePirate(db, r));

  final handler = const Pipeline()
      .addMiddleware(logRequests())
      .addMiddleware(corsHeaders())
      .addHandler(router.call);

  final server = await io.serve(handler, InternetAddress.anyIPv4, port);
  print('Bounty API: http://${server.address.host}:${server.port}');
}
