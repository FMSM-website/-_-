import React, { useRef } from 'react';
import { ArchiveRecord } from '../types';
import { X, Printer, Layers, FileText, CheckCircle2 } from 'lucide-react';

interface PrintCardModalProps {
  record: ArchiveRecord;
  allRecordsInBox: ArchiveRecord[];
  onClose: () => void;
}

export const PrintCardModal: React.FC<PrintCardModalProps> = ({ record, allRecordsInBox, onClose }) => {
  const printContentRef = useRef<HTMLDivElement>(null);
  
  // تصفية السجلات في العلبة لتجنب تكرار نفس السجل الحالي أو لإعادة الترتيب
  const totalInBox = allRecordsInBox.length;

  const handlePrint = () => {
    const printContent = printContentRef.current?.innerHTML;
    if (!printContent) return;

    // فتح نافذة طباعة مخصصة ومصقولة وبسيطة لتجنب مشاكل iframe
    const printWindow = window.open('', '_blank', 'width=800,height=900');
    if (!printWindow) {
      alert('يرجى السماح بالنوافذ المنبثقة (Popups) لتتمكن من معاينة وطباعة البطاقة الأرشيفية.');
      return;
    }

    printWindow.document.write(`
      <html lang="ar" dir="rtl">
        <head>
          <title>بطاقة أرشيفية - علبة ${record.boxNumber}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Amiri:wght@400;700&display=swap');
            body {
              font-family: 'Cairo', sans-serif;
              background-color: white;
              color: black;
              margin: 0;
              padding: 20px;
              direction: rtl;
            }
            .paper-card {
              border: 3px double #000;
              padding: 25px;
              margin-bottom: 30px;
              background: #fff;
              page-break-inside: avoid;
            }
            .header-republic {
              text-align: center;
              font-family: 'Amiri', serif;
              font-size: 20px;
              font-weight: bold;
              margin-bottom: 15px;
              border-bottom: 2px solid #000;
              padding-bottom: 8px;
            }
            .top-meta-grid {
              display: flex;
              justify-content: space-between;
              font-size: 11px;
              margin-bottom: 15px;
              line-height: 1.4;
            }
            .meta-right {
              text-align: right;
            }
            .meta-left {
              text-align: left;
              font-family: monospace;
            }
            .label-details-box {
              background-color: #f8fafc;
              border: 1px solid #000;
              padding: 15px;
              margin-bottom: 20px;
              font-size: 14px;
            }
            .label-row {
              display: flex;
              margin-bottom: 8px;
              border-bottom: 1px dashed #ccc;
              padding-bottom: 4px;
            }
            .label-row:last-child {
              border-bottom: none;
              margin-bottom: 0;
              padding-bottom: 0;
            }
            .label-title {
              font-weight: bold;
              min-width: 140px;
              color: #000;
            }
            .label-value {
              flex: 1;
            }
            .box-number-highlight {
              font-size: 26px;
              font-weight: 800;
              text-align: center;
              border: 2px solid #000;
              padding: 10px;
              background-color: #000;
              color: #fff !important;
              margin-top: 15px;
              border-radius: 4px;
              letter-spacing: 1px;
            }
            .subtitle-table {
              font-size: 14px;
              font-weight: bold;
              margin: 15px 0 8px 0;
              border-bottom: 2px solid #000;
              padding-bottom: 3px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              font-size: 11px;
              margin-top: 5px;
            }
            th, td {
              border: 1px solid #000;
              padding: 6px;
              text-align: right;
            }
            th {
              background-color: #eaeaea;
              font-weight: bold;
            }
            .footer-notes {
              margin-top: 25px;
              font-size: 9px;
              color: #555;
              text-align: center;
              border-top: 1px solid #ccc;
              padding-top: 10px;
            }
            @media print {
              .no-print { display: none !important; }
              body { padding: 0; }
            }
          </style>
        </head>
        <body>
          \${printContent}
          <script>
            window.onload = function() {
              window.print();
              setTimeout(() => { window.close(); }, 500);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
      
      {/* Container */}
      <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col my-8 border border-slate-100 animate-in fade-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-emerald-700/60 text-emerald-400 rounded-lg">
              <Printer size={20} />
            </span>
            <div>
              <h3 className="font-bold text-base font-sans">معاينة بطاقة العلبة الأرشيفية للطباعة</h3>
              <p className="text-xs text-slate-300 font-sans mt-0.5">مطابقة تماماً للنموذج الرسمي للمديرية ورقة ورصف العلب</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-2.5 bg-slate-800 text-slate-400 hover:text-white rounded-md hover:bg-slate-700 cursor-pointer text-sm"
          >
            إغلاق ✕
          </button>
        </div>

        {/* Modal Info Prompt */}
        <div className="bg-amber-50 border-b border-amber-200/60 p-4 text-xs text-amber-800 flex items-start gap-2.5">
          <Layers size={18} className="shrink-0 mt-0.5 text-amber-600" />
          <div>
            <span className="font-bold">ميزة المطابقة الذكية:</span> يقوم المعالج تلقائياً بتجميع كافة الملفات الفرعية (عددها {totalInBox} ملفات) المخزنة في قاعدة البيانات تحت رقم العلبة <strong className="underline">{record.boxNumber}</strong> لإنتاج ملصق جرد شامل بمحتوى العلبة لتلصق على وجه العلبة الخارجي، لتسهيل مأمورية الاسترجاع لاحقاً.
          </div>
        </div>

        {/* Outer Scroll Area (Interactive Preview) */}
        <div className="p-6 overflow-y-auto max-h-[550px] bg-slate-50 flex-1">
          
          <div className="p-3 bg-white border border-slate-200 rounded-xl mb-4 text-center">
            <p className="text-xs text-slate-500 font-medium">معاينة الورقة الحقيقية قبل إرسالها إلى طابعة الرفوف:</p>
          </div>

          {/* This block is clones to the print Window */}
          <div ref={printContentRef} className="bg-white p-8 border-3 border-double border-slate-950 shadow-sm mx-auto w-full max-w-2xl text-right">
            
            {/* Republic Header centered */}
            <div className="text-center font-serif text-[18px] md:text-[21px] font-bold border-b border-black pb-3 mb-4 select-none">
              الجمهورية الجزائرية الديمقراطية الشعبية
            </div>

            {/* Ministry Grid */}
            <div className="flex justify-between text-xs mb-5 font-sans pb-1 select-none">
              <div className="text-right">
                <div className="font-bold">وزارة المالية</div>
                <div className="text-[11px] text-slate-700">المديرية العامة للميزانية</div>
                <div className="text-[10px] text-slate-600 font-semibold">المديرية الجهوية للميزانية ورقلة</div>
              </div>
              <div className="text-left font-mono text-[9px] text-slate-400">
                <div>MINISTÈRE DES FINANCES</div>
                <div>REGION-04 - OUARGLA</div>
              </div>
            </div>

            {/* Custom Sticker Card Layout exactly matching image upper portion */}
            <div className="bg-slate-50 border-2 border-slate-950 p-5 font-sans text-sm mb-4">
              <div className="grid grid-cols-1 gap-2.5">
                
                <div className="flex border-b border-dashed border-slate-300 pb-1.5 justify-start">
                  <span className="font-bold text-slate-900 w-36 shrink-0 text-right">المصلحة:</span>
                  <span className="text-slate-800">{record.department || 'ارشيف المديرية الجهوية للميزانية'}</span>
                </div>

                <div className="flex border-b border-dashed border-slate-300 pb-1.5 justify-start">
                  <span className="font-bold text-slate-900 w-36 shrink-0 text-right">اسم الأرشيفي:</span>
                  <span className="text-slate-800 font-medium">{record.archivistName || 'A'}</span>
                </div>

                <div className="flex border-b border-dashed border-slate-300 pb-1.5 justify-start">
                  <span className="font-bold text-slate-900 w-36 shrink-0 text-right">رقم البطاقة الأرشيفية:</span>
                  <span className="text-slate-800 font-mono font-bold text-slate-900">{record.cardNumber || '877'}</span>
                </div>

                <div className="flex border-b border-dashed border-slate-300 pb-1.5 justify-start">
                  <span className="font-bold text-slate-900 w-36 shrink-0 text-right">عنوان الرصيد الأرشيفي:</span>
                  <span className="text-slate-800 font-medium text-emerald-900">{record.fundTitle || 'ملفات مستخدمين'}</span>
                </div>

                {/* Box Number in high highlight black background with white text */}
                <div className="mt-3 bg-slate-950 text-white p-3.5 rounded-sm text-center border border-black">
                  <div className="text-[11px] uppercase tracking-wider text-slate-300">رقم العلبة الأرشيفية المرجعي</div>
                  <div className="text-3xl font-extrabold font-mono tracking-widest mt-1 text-yellow-300">{record.boxNumber}</div>
                </div>

              </div>
            </div>

            {/* Sub-files listed under this box */}
            <div>
              <div className="flex items-center justify-between border-b-2 border-slate-950 pb-1 mb-2">
                <span className="font-bold text-xs font-sans text-slate-900 flex items-center gap-1">
                  <FileText size={14} /> جرد محتويات العلبة الحالية:
                </span>
                <span className="text-[11px] font-mono text-slate-400">({totalInBox} وثائق مسجلة)</span>
              </div>

              <table className="w-full text-[11px] border-collapse" style={{ direction: 'rtl' }}>
                <thead>
                  <tr className="bg-slate-100 border border-slate-950">
                    <th className="p-2 border border-slate-950 text-right font-bold w-16">الرقم الفرعي</th>
                    <th className="p-2 border border-slate-950 text-right font-bold w-28">المصدر / المنتج</th>
                    <th className="p-2 border border-slate-950 text-right font-bold">عنوان الملف / عنوان الملف الفرعي المكتمل</th>
                    <th className="p-2 border border-slate-950 text-center font-bold w-20">تاريخه</th>
                  </tr>
                </thead>
                <tbody>
                  {allRecordsInBox.map((item) => (
                    <tr key={item.id} className="border border-slate-950 hover:bg-slate-50/50">
                      <td className="p-2 border border-slate-950 font-mono text-xs">{item.subFileNumber}</td>
                      <td className="p-2 border border-slate-950 text-slate-700">{item.producer}</td>
                      <td className="p-2 border border-slate-950 text-slate-900 font-medium">{item.title}</td>
                      <td className="p-2 border border-slate-950 text-center font-mono text-xs">{item.ultimateDates}</td>
                    </tr>
                  ))}
                  {allRecordsInBox.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-4 text-center text-slate-400 italic">
                        لا توجد ملفات فرعية مسجلة في هذا الصندوق حالياً.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Standard Verification Footer */}
            <div className="mt-8 pt-4 border-t border-slate-300 text-center select-none">
              <div className="text-[9px] text-slate-500 leading-snug">
                نظام الأرشفة الموحد • نظام الرقمنة والبحث التلقائي لولاية ورقلة • رمز التصنيف: Regional-Budget-Ouargla-v3.5 <br />
                تاريخ الطباعة والمعاينة التلقائية: {new Date().toLocaleDateString('ar-DZ')} {new Date().toLocaleTimeString('ar-DZ')}
              </div>
            </div>

          </div>

        </div>

        {/* Action controls footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 px-6 flex items-center justify-between">
          <button
            onClick={onClose}
            className="p-2.5 px-5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
          >
            إلغاء المعاينة
          </button>
          
          <button
            onClick={handlePrint}
            className="p-2.5 px-6 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md shadow-emerald-700/10 transition-colors"
          >
            <Printer size={16} />
            إرسال مباشر إلى الطابعة (Print)
          </button>
        </div>

      </div>
    </div>
  );
};
export default PrintCardModal;
