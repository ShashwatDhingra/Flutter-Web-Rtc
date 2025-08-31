import 'package:uuid/uuid.dart';
import 'package:shared_preferences/shared_preferences.dart';

var uuid = Uuid();

Future<String> loadUserId() async {
  SharedPreferences pref = await SharedPreferences.getInstance();
  var userId;
  if (pref.containsKey('userId')) {
    userId = pref.getStringList('userId');
  } else {
    userId = uuid.v4();
    pref.setString('userId', userId);
  }
  return userId;
}
