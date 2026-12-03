import {useEffect, useRef, useState} from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Hand,
  MessageSquare,
  Plus,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {APK_BUILD_COMMANDS, MAIN_DART, PUBSPEC_YAML} from './flutterSource';

type ActiveTab = 'main.dart' | 'pubspec.yaml' | 'apk';

export default function App() {
  const [counter, setCounter] = useState<number>(1);
  const [snackMessage, setSnackMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('main.dart');
  const [copiedTarget, setCopiedTarget] = useState<string | null>(null);
  const snackTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (snackTimerRef.current) window.clearTimeout(snackTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleIncrement = () => {
    setCounter((prev) => prev + 1);
  };

  const handleReset = () => {
    setCounter(1);
  };

  const handleShowMessage = () => {
    if (snackTimerRef.current) {
      window.clearTimeout(snackTimerRef.current);
    }
    setSnackMessage(
      `رسالة صغيرة واضحة من Test Forge (العداد الحالي: ${counter})`,
    );
    snackTimerRef.current = window.setTimeout(() => {
      setSnackMessage(null);
    }, 3200);
  };

  const activeContent =
    activeTab === 'main.dart'
      ? MAIN_DART
      : activeTab === 'pubspec.yaml'
        ? PUBSPEC_YAML
        : APK_BUILD_COMMANDS;

  const handleCopy = async (content: string, key: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedTarget(key);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedTarget(null);
      }, 2000);
    } catch {
      setCopiedTarget(null);
    }
  };

  const handleDownloadFile = (filename: string, content: string) => {
    const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const lines = activeContent.split('\n');

  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#E6EDF5] flex flex-col">
      <header className="border-b border-[#1F2A3A] bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-[#E6EDF5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            Test Forge
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#94A3B8]">
            <a
              href="#preview"
              className="hover:text-[#E6EDF5] transition-colors whitespace-nowrap shrink-0"
            >
              المعاينة التفاعلية
            </a>
            <button
              type="button"
              onClick={() => setActiveTab('main.dart')}
              className="hover:text-[#E6EDF5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              lib/main.dart
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pubspec.yaml')}
              className="hover:text-[#E6EDF5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              pubspec.yaml
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('apk')}
              className="hover:text-[#E6EDF5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              بناء APK
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleCopy(activeContent, 'header')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#06131F] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              {copiedTarget === 'header' ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>تم النسخ</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>نسخ الكود</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main
        id="top"
        className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 lg:py-12"
      >
        <div className="mb-10 max-w-2xl">
          <p className="text-sm text-[#94A3B8] mb-2">
            Flutter 3 · Material 3 Dark Mode · جاهز لبناء APK
          </p>
          <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#E6EDF5] text-balance">
            تطبيق Test Forge بواجهة داكنة واسعة وكود جاهز للبناء المباشر
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <section
            id="preview"
            aria-label="المعاينة التفاعلية لتطبيق Flutter"
            className="lg:col-span-5 flex flex-col"
          >
            <div className="flex-1 rounded-3xl bg-[#0E131D] border border-[#1F2A3A] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1F2A3A]">
                <span className="font-display text-lg font-bold text-[#E6EDF5]">
                  Test Forge
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={counter <= 1}
                  aria-label="إعادة ضبط العداد"
                  title="إعادة ضبط العداد"
                  className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-[#94A3B8] hover:text-[#E6EDF5] hover:bg-[#162030] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <RotateCcw className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-6 my-auto">
                <div className="rounded-3xl bg-[#131924] border border-[#1F2A3A] p-7">
                  <div className="w-12 h-12 rounded-2xl bg-[#162538] flex items-center justify-center mb-5">
                    <Hand className="w-6 h-6 text-sky-400" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#E6EDF5] mb-2.5">
                    مرحباً بك في Test Forge
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#94A3B8]">
                    واجهة داكنة واسعة ومرتبة لتجربة العداد الرقمي وإظهار الرسائل بوضوح.
                  </p>
                </div>

                <div className="rounded-3xl bg-[#131924] border border-[#1F2A3A] px-7 py-8 text-center">
                  <p className="text-sm font-medium text-[#94A3B8] mb-3">
                    العداد الرقمي
                  </p>
                  <div
                    dir="ltr"
                    className="font-mono tabular-nums text-6xl font-bold text-[#E6EDF5] leading-none mb-7"
                  >
                    {counter}
                  </div>
                  <button
                    type="button"
                    onClick={handleIncrement}
                    className="w-full min-h-[56px] px-6 py-3.5 rounded-2xl bg-sky-400 hover:bg-sky-300 active:scale-[0.99] text-[#06131F] text-base font-semibold transition-all flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
                  >
                    <Plus className="w-5 h-5" aria-hidden="true" />
                    <span>تغيير العداد</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleShowMessage}
                  className="w-full min-h-[56px] px-6 py-3.5 rounded-2xl bg-[#131924] hover:bg-[#192231] active:scale-[0.99] border border-[#283548] text-[#E6EDF5] text-base font-semibold transition-all flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                  <span>إظهار رسالة صغيرة</span>
                </button>
              </div>

              <div className="h-16 mt-6 flex items-end justify-center">
                <AnimatePresence>
                  {snackMessage && (
                    <motion.div
                      initial={{opacity: 0, y: 12}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: 8}}
                      transition={{duration: 0.18}}
                      role="status"
                      aria-live="polite"
                      className="w-full rounded-2xl bg-[#1B2434] border border-sky-400 px-4 py-3.5 flex items-center gap-3"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-sky-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-[#E6EDF5]">
                        {snackMessage}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </section>

          <section
            aria-label="ملفات الكود الجاهز لبناء APK"
            className="lg:col-span-7 flex flex-col rounded-3xl bg-[#131924] border border-[#1F2A3A] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#1F2A3A] flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="ملفات المشروع"
                className="flex items-center gap-1 p-1 rounded-xl bg-[#0B0F17] border border-[#1F2A3A]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'main.dart'}
                  onClick={() => setActiveTab('main.dart')}
                  className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeTab === 'main.dart'
                      ? 'bg-[#1D2738] text-[#E6EDF5]'
                      : 'text-[#94A3B8] hover:text-[#E6EDF5]'
                  }`}
                >
                  lib/main.dart
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'pubspec.yaml'}
                  onClick={() => setActiveTab('pubspec.yaml')}
                  className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeTab === 'pubspec.yaml'
                      ? 'bg-[#1D2738] text-[#E6EDF5]'
                      : 'text-[#94A3B8] hover:text-[#E6EDF5]'
                  }`}
                >
                  pubspec.yaml
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'apk'}
                  onClick={() => setActiveTab('apk')}
                  className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeTab === 'apk'
                      ? 'bg-[#1D2738] text-[#E6EDF5]'
                      : 'text-[#94A3B8] hover:text-[#E6EDF5]'
                  }`}
                >
                  أوامر APK
                </button>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {activeTab !== 'apk' && (
                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadFile(
                        activeTab === 'main.dart'
                          ? 'main.dart'
                          : 'pubspec.yaml',
                        activeContent,
                      )
                    }
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-[#283548] hover:bg-[#192231] text-sm font-medium text-[#E6EDF5] whitespace-nowrap shrink-0 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>تنزيل الملف</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleCopy(activeContent, 'panel')}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1D2738] hover:bg-[#253247] text-sm font-medium text-[#E6EDF5] whitespace-nowrap shrink-0 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {copiedTarget === 'panel' ? (
                    <>
                      <Check
                        className="w-4 h-4 text-sky-400"
                        aria-hidden="true"
                      />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>نسخ</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {activeTab === 'apk' ? (
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[#E6EDF5]">
                    <Terminal
                      className="w-5 h-5 text-sky-400 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-semibold">
                      خطوات بناء ملف APK مباشرة
                    </h3>
                  </div>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    أنشئ مشروع Flutter جديد ثم استبدل محتوى ملفي pubspec.yaml و
                    lib/main.dart بالكود المرفق، وبعدها نفّذ الأوامر التالية في
                    الطرفية:
                  </p>
                  <pre
                    dir="ltr"
                    className="rounded-2xl bg-[#0B0F17] border border-[#1F2A3A] p-5 text-sm font-mono text-[#E6EDF5] overflow-x-auto leading-7"
                  >
                    <code>{APK_BUILD_COMMANDS}</code>
                  </pre>
                </div>

                <div className="pt-6 border-t border-[#1F2A3A] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-2xl bg-[#0B0F17] border border-[#1F2A3A]">
                    <p className="text-[#94A3B8] mb-1">مسار ملف الإخراج</p>
                    <p dir="ltr" className="font-mono text-xs text-sky-300">
                      build/app/outputs/flutter-apk/app-release.apk
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#0B0F17] border border-[#1F2A3A]">
                    <p className="text-[#94A3B8] mb-1">الاعتماديات الخارجية</p>
                    <p className="font-medium text-[#E6EDF5]">
                      صفر حزم خارجية (Material 3 مدمج)
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div
                dir="ltr"
                className="flex-1 overflow-auto max-h-[620px] bg-[#0B0F17] p-5 text-[13px] font-mono leading-6"
              >
                <table className="w-full border-collapse">
                  <tbody>
                    {lines.map((line, index) => (
                      <tr key={index} className="hover:bg-[#131924]/70">
                        <td className="select-none pr-4 text-right text-[#475569] tabular-nums w-10 align-top">
                          {index + 1}
                        </td>
                        <td className="text-[#E6EDF5] whitespace-pre">
                          {line || ' '}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
