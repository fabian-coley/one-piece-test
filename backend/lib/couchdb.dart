import 'dart:convert';

import 'package:http/http.dart' as http;

/// Cliente para CouchDB vía API REST.
class CouchDbClient {
  CouchDbClient({
    required this.baseUrl,
    String? username,
    String? password,
  })  : _auth = (username != null && password != null)
            ? 'Basic ${base64Encode(utf8.encode('$username:$password'))}'
            : null {
    _base = baseUrl.endsWith('/') ? baseUrl : '$baseUrl/';
  }

  final String baseUrl;
  final String? _auth;
  late final String _base;

  String get _authHeader => _auth != null ? 'Authorization' : '';

  Future<Map<String, String>> get _headers async {
    final h = <String, String>{
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
    if (_auth != null) h['Authorization'] = _auth!;
    return h;
  }

  Future<void> ensureDatabase(String dbName) async {
    final url = Uri.parse('$_base$dbName');
    final res = await http.get(url, headers: await _headers);
    if (res.statusCode == 404) {
      final create = await http.put(url, headers: await _headers);
      if (create.statusCode != 201 && create.statusCode != 202) {
        throw Exception('No se pudo crear la base de datos: ${create.body}');
      }
    } else if (res.statusCode != 200) {
      throw Exception('Error CouchDB: ${res.body}');
    }
  }

  Future<Map<String, dynamic>?> getDoc(String dbName, String docId) async {
    final url = Uri.parse('$_base$dbName/$docId');
    final res = await http.get(url, headers: await _headers);
    if (res.statusCode == 404) return null;
    if (res.statusCode != 200) throw Exception('CouchDB getDoc: ${res.body}');
    return jsonDecode(res.body) as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> putDoc(
    String dbName,
    String docId,
    Map<String, dynamic> doc, {
    String? rev,
  }) async {
    final body = Map<String, dynamic>.from(doc)
      ..['_id'] = docId
      ..remove('id');
    if (rev != null) body['_rev'] = rev;

    final url = Uri.parse('$_base$dbName/$docId');
    final res = await http.put(
      url,
      headers: await _headers,
      body: jsonEncode(body),
    );
    if (res.statusCode != 201 && res.statusCode != 200) {
      throw Exception('CouchDB putDoc: ${res.body}');
    }
    return jsonDecode(res.body) as Map<String, dynamic>;
  }

  Future<bool> deleteDoc(String dbName, String docId, String rev) async {
    final url = Uri.parse('$_base$dbName/$docId?rev=$rev');
    final res = await http.delete(url, headers: await _headers);
    return res.statusCode == 200;
  }

  /// Lista todos los documentos (incluyendo cuerpo).
  Future<List<Map<String, dynamic>>> allDocs(String dbName) async {
    final url = Uri.parse('$_base$dbName/_all_docs?include_docs=true');
    final res = await http.get(url, headers: await _headers);
    if (res.statusCode != 200) throw Exception('CouchDB all_docs: ${res.body}');
    final data = jsonDecode(res.body) as Map<String, dynamic>;
    final rows = data['rows'] as List<dynamic>? ?? [];
    final list = <Map<String, dynamic>>[];
    for (final r in rows) {
      final row = r as Map<String, dynamic>;
      final doc = row['doc'] as Map<String, dynamic>?;
      if (doc != null && doc['_id'] is String && !(doc['_id'] as String).startsWith('_design/')) {
        list.add(doc);
      }
    }
    return list;
  }
}
