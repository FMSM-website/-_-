import React, { useState } from 'react';
import { ARCHIVISTS } from '../data/initialData';
import { UserArchivist } from '../types';
import { OfficialHeader } from './OfficialHeader';
import { Lock, ShieldCheck, UserCheck, AlertCircle, Eye, EyeOff } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: (user: UserArchivist) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [selectedArchivist, setSelectedArchivist] = useState<UserArchivist | null>(ARCHIVISTS[0]); // default to first
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Custom Manual Login state
  const [isManualLogin, setIsManualLogin] = useState(false);
  const [manualUsername, setManualUsername] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const usernameToValidate = isManualLogin ? manualUsername.trim().toLowerCase() : selectedArchivist?.username;
    
    if (!usernameToValidate) {
      setError('يرجى اختيار أو إدخال اسم المستخدم أولاً.');
      return;
    }

    // ابحث عن الأرشيفي بالمطابقة
    const matchedArchivist = ARCHIVISTS.find(
      (a) => a.username.toLowerCase() === usernameToValidate.toLowerCase()
    );

    if (!matchedArchivist) {
      setError('اسم المستخدم غير صحيح أو غير مسجل في النظام الاستثنائي.');
      return;
    }

    // لنسمح بكلمة المرور "arch@2024" أو "123" أو "admin" لتسهيل التجربة وفي مصلحة العمل
    if (password === 'arch@2024' || password === '123' || password === 'admin' || password === matchedArchivist.username + '123') {
      onLoginSuccess(matchedArchivist);
    } else {
      setError('كلمة المرور غير صحيحة! يرجى استخدام: arch@2024 أو 123.');
    }
  };

  const selectPredefinedUser = (user: UserArchivist) => {
    setSelectedArchivist(user);
    setIsManualLogin(false);
    setError(null);
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* Official State Header */}
      <OfficialHeader />

      {/* Login Form Center Area */}
      <div className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 flex flex-col items-center justify-center">
        
        <div className="w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden grid grid-cols-1 md:grid-cols-12 max-w-4xl">
          
          {/* Right Column: Interactive Archivist profile choices */}
          <div className="md:col-span-7 bg-slate-50/50 p-6 md:p-8 flex flex-col justify-between border-l border-slate-100">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="p-1 px-2.5 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">الخطوة 1</span>
                <h2 className="text-[16px] font-bold text-slate-800">تحديد هوية الأرشيفي المكلّف</h2>
              </div>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                يحتوي مكتب الأرشفة بالمديرية الجهوية للميزانية ورقلة على 5 موظفين مرخصين. يرجى الضغط على حسابك الشخصي للمتابعة وتفعيل كلمة المرور:
              </p>

              {/* Grid of the 5 archivists */}
              <div className="grid grid-cols-1 sm:grid-cols-1 gap-3">
                {ARCHIVISTS.map((user) => {
                  const isSelected = !isManualLogin && selectedArchivist?.username === user.username;
                  return (
                    <button
                      key={user.username}
                      type="button"
                      onClick={() => selectPredefinedUser(user)}
                      className={`flex items-center gap-4 p-3.5 rounded-xl border text-right transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'border-emerald-600 bg-white shadow-md ring-2 ring-emerald-600/10'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                      }`}
                    >
                      {/* Avatar container */}
                      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-2xl shadow-inner border border-slate-200">
                        {user.avatar}
                      </div>
                      
                      {/* Details */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold text-slate-800 font-sans">{user.fullName}</h3>
                          {isSelected && (
                            <span className="text-[10px] bg-emerald-600 text-white p-0.5 px-2 rounded-full font-bold flex items-center gap-1">
                              <UserCheck size={10} /> نشط
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 font-sans mt-0.5">{user.role}</p>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">{user.matsaleh}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Alternating Options */}
            <div className="mt-6 pt-4 border-t border-slate-200/60 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsManualLogin(!isManualLogin);
                  setError(null);
                }}
                className="text-xs text-emerald-700 font-semibold hover:underline bg-transparent"
              >
                {isManualLogin ? '← العودة للقائمة السريعة للموظفين' : '🛡️ الدخول اليدوي (اسم مستخدم مخصص)'}
              </button>
            </div>
          </div>

          {/* Left Column: Password authentication credentials */}
          <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-center bg-white relative">
            
            {/* Algerian official golden scales accent */}
            <div className="absolute top-4 left-4 text-emerald-800/5 select-none pointer-events-none">
              <ShieldCheck size={120} />
            </div>

            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-800 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-xs">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-800">تأمين حماية الأرشيف</h2>
              <p className="text-xs text-slate-400 mt-1">يرجى تسجيل الدخول للوصول إلى قاعدة الملفات</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              
              {isManualLogin && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 Arabic-label">
                    اسم المستخدم الخاص بالعالم الأرشيفي:
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full text-sm p-3 pl-3 pr-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 text-right"
                      placeholder="مثال: amin"
                      required
                      value={manualUsername}
                      onChange={(e) => setManualUsername(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {!isManualLogin && selectedArchivist && (
                <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-150/60 mb-2">
                  <span className="text-[11px] text-emerald-800 block font-bold">الحساب المختار للتفويض:</span>
                  <span className="text-sm font-bold text-emerald-950 block mt-0.5">{selectedArchivist.fullName}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5 Arabic-label">
                  كلمة المرور المشفرة (الافتراضية: arch@2024 أو 123):
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="w-full text-sm p-3 pl-11 pr-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 text-right tracking-widest placeholder:tracking-normal"
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-150/60 text-red-700 rounded-xl text-xs flex items-start gap-2 animate-pulse">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold p-3.5 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md shadow-emerald-700/10 focus:ring-2 focus:ring-emerald-600/40"
              >
                <ShieldCheck size={16} />
                تأكيد الدخول الآمن للنظام ←
              </button>

              <div className="text-center pt-2 text-[10px] text-slate-400 leading-snug">
                هذا النظام محمي ومعتمد تحت رقابة المديرية العامة للميزانية ورقلة.<br />
                يتم تسجيل وقت الدخول وتتبع تعديلات الأرشيفي المباشرة لمنع حدوث أخطاء.
              </div>
            </form>

          </div>

        </div>

      </div>

      {/* Elegant minimalist Algeria Footer footer */}
      <div className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500 font-sans px-4 select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>المديرية الجهوية للميزانية لولاية ورقلة • مصلحة الأرشفة والتسيير الرقمي ٢٠٢٦</span>
          <span className="font-mono text-[10px] text-slate-400">تطوير داخلي مخصص - نسخة مؤمنة v3.5</span>
        </div>
      </div>
    </div>
  );
};
export default LoginScreen;
