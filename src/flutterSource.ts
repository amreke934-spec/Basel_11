export const PUBSPEC_YAML = `name: test_forge
description: A simple, spacious Dark Mode Flutter application named Test Forge.
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.2.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter

dev_dependencies:
  flutter_test:
    sdk: flutter

flutter:
  uses-material-design: true`;

export const MAIN_DART = `import 'package:flutter/material.dart';

void main() {
  runApp(const TestForgeApp());
}

class TestForgeApp extends StatelessWidget {
  const TestForgeApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Test Forge',
      debugShowCheckedModeBanner: false,
      themeMode: ThemeMode.dark,
      darkTheme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF0B0F17),
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFF38BDF8),
          onPrimary: Color(0xFF06131F),
          secondary: Color(0xFF818CF8),
          onSecondary: Color(0xFF0B1020),
          surface: Color(0xFF131924),
          onSurface: Color(0xFFE6EDF5),
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF0B0F17),
          foregroundColor: Color(0xFFE6EDF5),
          elevation: 0,
          scrolledUnderElevation: 0,
          centerTitle: true,
        ),
      ),
      home: const HomeScreen(),
    );
  }
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _counter = 1;

  void _incrementCounter() {
    setState(() {
      _counter++;
    });
  }

  void _resetCounter() {
    setState(() {
      _counter = 1;
    });
  }

  void _showMessage() {
    final messenger = ScaffoldMessenger.of(context);
    messenger.clearSnackBars();
    messenger.showSnackBar(
      SnackBar(
        behavior: SnackBarBehavior.floating,
        margin: const EdgeInsets.fromLTRB(20, 0, 20, 20),
        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 14),
        backgroundColor: const Color(0xFF1B2434),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
          side: const BorderSide(color: Color(0xFF38BDF8), width: 1),
        ),
        duration: const Duration(seconds: 3),
        content: Row(
          children: [
            const Icon(
              Icons.check_circle_outline_rounded,
              color: Color(0xFF38BDF8),
              size: 22,
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Text(
                'رسالة صغيرة واضحة من Test Forge (العداد الحالي: $_counter)',
                style: const TextStyle(
                  color: Color(0xFFE6EDF5),
                  fontSize: 14,
                  fontWeight: FontWeight.w500,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Directionality(
      textDirection: TextDirection.rtl,
      child: Scaffold(
        appBar: AppBar(
          title: const Text(
            'Test Forge',
            style: TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.w700,
              letterSpacing: 0.4,
            ),
          ),
          actions: [
            IconButton(
              tooltip: 'إعادة ضبط العداد',
              onPressed: _counter > 1 ? _resetCounter : null,
              icon: const Icon(Icons.refresh_rounded),
            ),
            const SizedBox(width: 8),
          ],
        ),
        body: SafeArea(
          child: LayoutBuilder(
            builder: (context, constraints) {
              return SingleChildScrollView(
                padding: const EdgeInsets.symmetric(
                  horizontal: 24,
                  vertical: 28,
                ),
                child: ConstrainedBox(
                  constraints: BoxConstraints(
                    minHeight: (constraints.maxHeight - 56).clamp(
                      0.0,
                      double.infinity,
                    ),
                  ),
                  child: Center(
                    child: ConstrainedBox(
                      constraints: const BoxConstraints(maxWidth: 520),
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          Container(
                            padding: const EdgeInsets.all(28),
                            decoration: BoxDecoration(
                              color: const Color(0xFF131924),
                              borderRadius: BorderRadius.circular(24),
                              border: Border.all(
                                color: const Color(0xFF1F2A3A),
                              ),
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Container(
                                  width: 48,
                                  height: 48,
                                  decoration: BoxDecoration(
                                    color: const Color(0xFF162538),
                                    borderRadius: BorderRadius.circular(14),
                                  ),
                                  child: const Icon(
                                    Icons.waving_hand_rounded,
                                    color: Color(0xFF38BDF8),
                                    size: 24,
                                  ),
                                ),
                                const SizedBox(height: 20),
                                const Text(
                                  'مرحباً بك في Test Forge',
                                  style: TextStyle(
                                    fontSize: 24,
                                    fontWeight: FontWeight.w700,
                                    color: Color(0xFFE6EDF5),
                                    height: 1.3,
                                  ),
                                ),
                                const SizedBox(height: 10),
                                const Text(
                                  'واجهة داكنة واسعة ومرتبة لتجربة العداد الرقمي وإظهار الرسائل بوضوح.',
                                  style: TextStyle(
                                    fontSize: 15,
                                    color: Color(0xFF94A3B8),
                                    height: 1.6,
                                  ),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: 24),
                          Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 28,
                              vertical: 32,
                            ),
                            decoration: BoxDecoration(
                              color: const Color(0xFF131924),
                              borderRadius: BorderRadius.circular(24),
                              border: Border.all(
                                color: const Color(0xFF1F2A3A),
                              ),
                            ),
                            child: Column(
                              children: [
                                const Text(
                                  'العداد الرقمي',
                                  style: TextStyle(
                                    fontSize: 15,
                                    fontWeight: FontWeight.w500,
                                    color: Color(0xFF94A3B8),
                                  ),
                                ),
                                const SizedBox(height: 12),
                                Text(
                                  '$_counter',
                                  style: const TextStyle(
                                    fontSize: 64,
                                    fontWeight: FontWeight.w700,
                                    color: Color(0xFFE6EDF5),
                                    height: 1.1,
                                  ),
                                ),
                                const SizedBox(height: 28),
                                FilledButton.icon(
                                  onPressed: _incrementCounter,
                                  icon: const Icon(Icons.add_rounded, size: 22),
                                  label: const Text(
                                    'تغيير العداد',
                                    style: TextStyle(
                                      fontSize: 16,
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                  style: FilledButton.styleFrom(
                                    minimumSize: const Size.fromHeight(56),
                                    backgroundColor: const Color(0xFF38BDF8),
                                    foregroundColor: const Color(0xFF06131F),
                                    shape: RoundedRectangleBorder(
                                      borderRadius: BorderRadius.circular(16),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: 20),
                          OutlinedButton.icon(
                            onPressed: _showMessage,
                            icon: const Icon(
                              Icons.chat_bubble_outline_rounded,
                              size: 20,
                            ),
                            label: const Text(
                              'إظهار رسالة صغيرة',
                              style: TextStyle(
                                fontSize: 16,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                            style: OutlinedButton.styleFrom(
                              minimumSize: const Size.fromHeight(56),
                              foregroundColor: const Color(0xFFE6EDF5),
                              backgroundColor: const Color(0xFF131924),
                              side: const BorderSide(
                                color: Color(0xFF283548),
                              ),
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(16),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              );
            },
          ),
        ),
      ),
    );
  }
}`;

export const APK_BUILD_COMMANDS = `flutter create --project-name test_forge test_forge
cd test_forge
flutter pub get
flutter analyze
flutter build apk --release`;
