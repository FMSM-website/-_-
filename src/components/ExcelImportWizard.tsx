import React, { useState } from 'react';
import { ArchiveRecord, SheetTab, UserArchivist } from '../types';
import { SHEET_TABS } from '../data/initialData';
import { Table, Upload, AlertCircle, Sparkles, CheckSquare, PlusCircle } from 'lucide-react';

interface ExcelImportWizardProps {
  activeUser: UserArchivist;
  onImportCompleted: (importedRecords: ArchiveRecord[]) => void;
  onClose: () => void;
}

export const ExcelImportWizard: React.FC<ExcelImportWizardProps> = ({ activeUser, onImportCompleted, onClose }) => {
  const [targetSheet, setTargetSheet] = useState<string>('employees');
  const [boxNumber, setBoxNumber] = useState<string>('N7/877');
  const [cardNumber, setCardNumber] = useState<string>('877');
  const [fundTitle, setFundTitle] = useState<string>('ملفات مستخدمين');
  
  const [pasteContent, setPasteContent] = useState<string>('');
  const [parsedRecords, setParsedRecords] = useState<Partial<ArchiveRecord>[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // معالجة اللصق التلقائي من إكسل
  const handleParseData = () => {
    setError(null);
    setSuccessMsg(null);
    
    if (!pasteContent.trim()) {
      setError('يرجى لصق بيانات إكسل أولاً!');
      return;
    }

    try {
      const lines = pasteContent.split('\n').filter(line => line.trim());
      const tempRecords: Partial<ArchiveRecord>[] = [];

      lines.forEach((line, index) => {
        // أعمدة إكسل تكون مفصولة بـ Tab عند نسخها
        const cols = line.split('\t').map(c => c.trim());
        
        // إذا كان السطر يضم بيانات كافية (على الأقل عمود العنوان)
        if (cols.length > 0) {
          // محاولة استشعار الترتيب:
          // العمود الأول: رقم الملف الفرعي
          // العمود الثاني: المصدر/المنتج
          // العمود الثالث: عنوان الملف/عنوان الملف الفرعي
          // العمود الرابع: التواريخ القصوى
          // العمود الخامس: ملاحظة
          const subFile = cols[0] || '';
          const producer = cols[1] || '';
          const title = cols[2] || '';
          const dates = cols[3] || '';
          const remark = cols[4] || '';

          // إذا تجاوزنا العناوين التوضيحية (في حال نسخ رأس الجدول مع البيانات)
          if (title === 'عنوان الملف/عنوان الملف الفرعي' || title.includes('عنوان الملف الفرعي') || subFile.includes('رقم الملف')) {
            return; // تخطي رأس الجدول
          }

          tempRecords.push({
            id: `imported-${Date.now()}-${index}`,
            subFileNumber: subFile,
            producer: producer || 'غير محدد',
            title: title || cols.join(' ') || 'ملف أرشيفي فرعي', // حماية إذا كان الترتيب مختلفاً كلياً
            ultimateDates: dates || 'غير متوفر',
            remark: remark || '',
            boxNumber: boxNumber || 'N7/877',
            cardNumber: cardNumber || '877',
            fundTitle: fundTitle || 'ملفات مستخدمين',
            archivistName: activeUser.fullName,
            department: activeUser.matsaleh,
            sheet: targetSheet,
            createdAt: new Date().toISOString()
          });
        }
      });

      if (tempRecords.length === 0) {
        setError('تعذر تحديد أعمدة منسقة بشكل صحيح. يرجى التحقق من النسخ من إكسل.');
      } else {
        setParsedRecords(tempRecords);
        setSuccessMsg(`تم استكشاف وتفكيك ${tempRecords.length} سطر أرشيفي بنجاح من الحافظة!`);
      }
    } catch (e) {
      setError('حدث خطأ أثناء تفكيك وقراءة البيانات المنسوخة. تأكد من أن التنسيق سليم.');
    }
  };

  const handleFinalImport = () => {
    if (parsedRecords.length === 0) return;
    
    // إتمام الحقول الناقصة وإرسالها
    const finalRecords = parsedRecords.map(rec => ({
      ...rec,
      boxNumber: boxNumber.trim(),
      cardNumber: cardNumber.trim(),
      fundTitle: fundTitle.trim(),
      sheet: targetSheet
    })) as ArchiveRecord[];

    onImportCompleted(finalRecords);
  };

  const loadSampleTemplate = () => {
    // قالب توضيحي للمستخدم ليجربه
    const sample = `01/1997\tمكتب المستخدمين\tملف ترقية الموظف (سليمان بن علي) منظفة مؤقتة الرقابة المالية تمنراست\t1997\tتم التثبيت
02/2006\tالمديرية الجهوية للميزانية\tملف تقاعد الموظف (بلخيري أحمد) حارس مؤقت الرقابة المالية الوادي\t2006\tكامل المستحقات
03/1997\tالرقابة المالية إيليزي\tملف استقالة السيد (زهرة جبار) مساعد إدارة رئيسي الرقابة المالية اليزي\t1997\tمستقر بالرفوف`;
    setPasteContent(sample);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
      
      {/* Container */}
      <div className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col my-8 border border-slate-100 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-emerald-800 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-emerald-700 text-emerald-100 rounded-lg">
              <Upload size={20} />
            </span>
            <div>
              <h3 className="font-bold text-base font-sans">معالج استيراد البيانات السريع من إكسل (Excel)</h3>
              <p className="text-xs text-emerald-250 font-sans mt-0.5">انسخ الأعمدة مباشرة من كلاسور إكسل الخاص بك والصقها هنا لمطابقتها فوراً</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-2.5 bg-emerald-900/70 text-emerald-200 hover:text-white rounded-md hover:bg-emerald-950 cursor-pointer text-sm"
          >
            إغلاق ✕
          </button>
        </div>

        {/* Form content */}
        <div className="p-6 overflow-y-auto max-h-[550px] space-y-6">
          
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-150 grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">الورقة المستهدفة (الشيت):</label>
              <select
                className="w-full text-xs p-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-600"
                value={targetSheet}
                onChange={(e) => setTargetSheet(e.target.value)}
              >
                {SHEET_TABS.map((tab) => (
                  <option key={tab.id} value={tab.id}>{tab.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">رقم العلبة الحالي:</label>
              <input
                type="text"
                className="w-full text-xs p-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-600 font-mono"
                placeholder="N7/877"
                value={boxNumber}
                onChange={(e) => setBoxNumber(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">رقم البطاقة الأرشيفية:</label>
              <input
                type="text"
                className="w-full text-xs p-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-600 font-mono"
                placeholder="877"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">عنوان الرصيد الإجمالي:</label>
              <input
                type="text"
                className="w-full text-xs p-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-600"
                placeholder="ملفات مستخدمين"
                value={fundTitle}
                onChange={(e) => setFundTitle(e.target.value)}
              />
            </div>

          </div>

          {/* Paste Area */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="block text-xs font-bold text-slate-700">الصق محتويات الخلايا من إكسل هنا (تنسيق خمسة أعمدة):</label>
              <button
                type="button"
                onClick={loadSampleTemplate}
                className="text-[10px] text-emerald-700 font-bold hover:underline bg-white border border-emerald-200 p-1 px-2.5 rounded-lg flex items-center gap-1"
              >
                <Sparkles size={12} /> تحميل نموذج تجريبي للاختبار
              </button>
            </div>
            
            <textarea
              className="w-full h-32 p-3 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600/10 focus:border-emerald-600 font-mono text-right"
              placeholder={`انسخ الأسطر من إكسل مباشرة والصقها هنا...\nالمثال:\nرقم الملف الفرعي\tالمصدر/المنتج\tعنوان الملف الفرعي\tالتواريخ القصوى\tملاحظة`}
              value={pasteContent}
              onChange={(e) => setPasteContent(e.target.value)}
            />
            
            <p className="text-[10px] text-slate-400 font-sans">
              * ملاحظة احترافية: من المستحسن فحص أن الترتيب للأعمدة هو كما يلي:  رقم الملف الفرعي ↤ المصدر ↤ عنوان الملف ↤ التواريخ القصوى ↤ ملاحظة.
            </p>
          </div>

          {/* Parsed Preview Table if available */}
          {parsedRecords.length > 0 && (
            <div className="space-y-2 animate-in fade-in duration-200">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <CheckSquare className="text-emerald-600" size={15} /> معانية السجلات التي تم قراءتها بنجاح ({parsedRecords.length} سجل):
              </h4>
              <div className="border border-slate-200 rounded-xl overflow-x-auto max-h-56 bg-white shadow-xs">
                <table className="w-full text-[11px] text-right border-collapse">
                  <thead className="bg-slate-50 sticky top-0 border-b border-slate-200">
                    <tr>
                      <th className="p-2 text-slate-700 font-bold">الرقم الفرعي</th>
                      <th className="p-2 text-slate-700 font-bold">المصدر / المنتج</th>
                      <th className="p-2 text-slate-700 font-bold">عنوان الملف / الملف الفرعي</th>
                      <th className="p-2 text-slate-700 font-bold">التواريخ</th>
                      <th className="p-2 text-slate-700 font-bold">ملاحظاتنا</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {parsedRecords.map((rec, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="p-2 text-slate-900 font-mono">{rec.subFileNumber}</td>
                        <td className="p-2 text-slate-600">{rec.producer}</td>
                        <td className="p-2 text-slate-900 font-medium">{rec.title}</td>
                        <td className="p-2 text-slate-500 font-mono">{rec.ultimateDates}</td>
                        <td className="p-2 text-slate-400">{rec.remark || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-50 border border-red-150/60 text-red-700 text-xs rounded-xl flex items-start gap-2">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-150/60 text-emerald-800 text-xs rounded-xl flex items-start gap-2">
              <Sparkles size={16} className="shrink-0 mt-0.5 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

        </div>

        {/* Footer controls */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 px-6 flex items-center justify-between">
          <button
            onClick={handleParseData}
            className="p-2.5 px-5 bg-white border border-emerald-600 text-emerald-800 hover:bg-emerald-50 rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center gap-1"
          >
            حلل وفكك البيانات ⚙️
          </button>
          
          <button
            onClick={handleFinalImport}
            disabled={parsedRecords.length === 0}
            className={`p-2.5 px-6 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
              parsedRecords.length > 0 
                ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-md shadow-emerald-700/10' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <PlusCircle size={16} />
            تأكيد إدخال البيانات المفرزة لقاعدة البيانات
          </button>
        </div>

      </div>
    </div>
  );
};
export default ExcelImportWizard;
