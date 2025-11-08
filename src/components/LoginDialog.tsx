import { useState } from 'react';
import { LogIn, User, Phone, Mail, Lock, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { toast } from 'sonner';
import { t, Language, getDirection } from '../lib/i18n';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface LoginDialogProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: { name: string; email: string; phone: string }) => void;
}

export function LoginDialog({
  language,
  isOpen,
  onClose,
  onLoginSuccess,
}: LoginDialogProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [isOTPSent, setIsOTPSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [loginData, setLoginData] = useState({
    phone: '',
    otp: '',
  });
  
  const [registerData, setRegisterData] = useState({
    fullName: '',
    email: '',
    phone: '',
    otp: '',
  });

  const direction = getDirection(language);

  const handleSendOTP = async (phone: string, isRegister: boolean = false) => {
    if (!phone || phone.length < 10) {
      toast.error(
        language === 'ar'
          ? 'الرجاء إدخال رقم هاتف صحيح'
          : 'Please enter a valid phone number'
      );
      return;
    }

    setIsLoading(true);
    
    // Simulate sending OTP
    setTimeout(() => {
      setIsLoading(false);
      setIsOTPSent(true);
      toast.success(
        language === 'ar'
          ? 'تم إرسال رمز التحقق إلى هاتفك'
          : 'Verification code sent to your phone',
        {
          icon: <CheckCircle2 className="w-5 h-5 text-green-600" />,
        }
      );
    }, 1500);
  };

  const handleVerifyOTP = async () => {
    const otp = activeTab === 'login' ? loginData.otp : registerData.otp;
    
    if (!otp || otp.length !== 6) {
      toast.error(
        language === 'ar'
          ? 'الرجاء إدخال رمز التحقق المكون من 6 أرقام'
          : 'Please enter the 6-digit verification code'
      );
      return;
    }

    setIsLoading(true);

    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      
      if (activeTab === 'login') {
        onLoginSuccess({
          name: 'أحمد محمد',
          email: 'ahmed@example.com',
          phone: loginData.phone,
        });
      } else {
        onLoginSuccess({
          name: registerData.fullName,
          email: registerData.email,
          phone: registerData.phone,
        });
      }
      
      toast.success(t(language, 'loginSuccess'));
      handleClose();
    }, 1500);
  };

  const handleClose = () => {
    setIsOTPSent(false);
    setLoginData({ phone: '', otp: '' });
    setRegisterData({ fullName: '', email: '', phone: '', otp: '' });
    setActiveTab('login');
    onClose();
  };

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    return numbers.slice(0, 15);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent 
        className="sm:max-w-md w-[95vw] max-h-[90vh] overflow-y-auto p-4 sm:p-6"
        dir={direction}
      >
        <DialogHeader className={direction === 'rtl' ? 'text-right' : 'text-left'}>
          <DialogTitle className="flex items-center gap-2 text-xl sm:text-2xl">
            <LogIn className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            {language === 'ar' ? 'تسجيل الدخول / إنشاء حساب' : 'Login / Register'}
          </DialogTitle>
          <DialogDescription className={direction === 'rtl' ? 'text-right' : 'text-left'}>
            {language === 'ar'
              ? 'سجل الدخول أو أنشئ حساب جديد للوصول إلى جميع الميزات'
              : 'Login or create a new account to access all features'}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'login' | 'register')} dir={direction}>
          <TabsList className="grid w-full grid-cols-2 gap-1">
            <TabsTrigger value="login" className="text-xs sm:text-sm">
              {t(language, 'login')}
            </TabsTrigger>
            <TabsTrigger value="register" className="text-xs sm:text-sm">
              {language === 'ar' ? 'حساب جديد' : 'Register'}
            </TabsTrigger>
          </TabsList>

          {/* Login Tab */}
          <TabsContent value="login" className="space-y-4 mt-4">
            <AnimatePresence mode="wait">
              {!isOTPSent ? (
                <motion.div
                  key="phone-input"
                  initial={{ opacity: 0, x: direction === 'rtl' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction === 'rtl' ? -20 : 20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="login-phone" className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {t(language, 'phone')}
                    </Label>
                    <Input
                      id="login-phone"
                      type="tel"
                      value={loginData.phone}
                      onChange={(e) =>
                        setLoginData({ ...loginData, phone: formatPhoneNumber(e.target.value) })
                      }
                      placeholder={language === 'ar' ? '05xxxxxxxx' : '+1234567890'}
                      className="text-base"
                      dir="ltr"
                    />
                  </div>

                  <Button
                    onClick={() => handleSendOTP(loginData.phone)}
                    className="w-full bg-primary hover:bg-primary/90"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        <Phone className="w-4 h-4 mr-2 ml-2" />
                        {language === 'ar' ? 'إرسال رمز التحقق' : 'Send Verification Code'}
                      </>
                    )}
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="otp-input"
                  initial={{ opacity: 0, x: direction === 'rtl' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction === 'rtl' ? -20 : 20 }}
                  className="space-y-4"
                >
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground mb-1">
                      {language === 'ar'
                        ? 'تم إرسال رمز التحقق إلى'
                        : 'Verification code sent to'}
                    </p>
                    <p className="text-lg dir-ltr">{loginData.phone}</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-otp" className="flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      {language === 'ar' ? 'رمز التحقق' : 'Verification Code'}
                    </Label>
                    <Input
                      id="login-otp"
                      type="text"
                      inputMode="numeric"
                      value={loginData.otp}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                        setLoginData({ ...loginData, otp: value });
                      }}
                      placeholder="123456"
                      className="text-center text-2xl tracking-widest"
                      maxLength={6}
                      dir="ltr"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setIsOTPSent(false)}
                      className="flex-1"
                    >
                      {t(language, 'back')}
                    </Button>
                    <Button
                      onClick={handleVerifyOTP}
                      className="flex-1 bg-primary hover:bg-primary/90"
                      disabled={isLoading || loginData.otp.length !== 6}
                    >
                      {isLoading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                      ) : (
                        t(language, 'confirm')
                      )}
                    </Button>
                  </div>

                  <Button
                    variant="ghost"
                    onClick={() => handleSendOTP(loginData.phone)}
                    className="w-full text-sm"
                  >
                    {language === 'ar' ? 'إعادة إرسال الرمز' : 'Resend Code'}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </TabsContent>

          {/* Register Tab */}
          <TabsContent value="register" className="space-y-4 mt-4">
            <AnimatePresence mode="wait">
              {!isOTPSent ? (
                <motion.div
                  key="register-form"
                  initial={{ opacity: 0, x: direction === 'rtl' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction === 'rtl' ? -20 : 20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="register-name" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {t(language, 'fullName')}
                    </Label>
                    <Input
                      id="register-name"
                      type="text"
                      value={registerData.fullName}
                      onChange={(e) =>
                        setRegisterData({ ...registerData, fullName: e.target.value })
                      }
                      placeholder={language === 'ar' ? 'أحمد محمد' : 'John Doe'}
                      className="text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email" className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {t(language, 'email')}
                    </Label>
                    <Input
                      id="register-email"
                      type="email"
                      value={registerData.email}
                      onChange={(e) =>
                        setRegisterData({ ...registerData, email: e.target.value })
                      }
                      placeholder="example@email.com"
                      className="text-base"
                      dir="ltr"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-phone" className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {t(language, 'phone')}
                    </Label>
                    <Input
                      id="register-phone"
                      type="tel"
                      value={registerData.phone}
                      onChange={(e) =>
                        setRegisterData({ ...registerData, phone: formatPhoneNumber(e.target.value) })
                      }
                      placeholder={language === 'ar' ? '05xxxxxxxx' : '+1234567890'}
                      className="text-base"
                      dir="ltr"
                    />
                  </div>

                  <Button
                    onClick={() => {
                      if (!registerData.fullName || !registerData.email || !registerData.phone) {
                        toast.error(t(language, 'fillAllFields'));
                        return;
                      }
                      handleSendOTP(registerData.phone, true);
                    }}
                    className="w-full bg-primary hover:bg-primary/90"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        <Phone className="w-4 h-4 mr-2 ml-2" />
                        {language === 'ar' ? 'إرسال رمز التحقق' : 'Send Verification Code'}
                      </>
                    )}
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="register-otp"
                  initial={{ opacity: 0, x: direction === 'rtl' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction === 'rtl' ? -20 : 20 }}
                  className="space-y-4"
                >
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground mb-1">
                      {language === 'ar'
                        ? 'تم إرسال رمز التحقق إلى'
                        : 'Verification code sent to'}
                    </p>
                    <p className="text-lg dir-ltr">{registerData.phone}</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-otp" className="flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      {language === 'ar' ? 'رمز التحقق' : 'Verification Code'}
                    </Label>
                    <Input
                      id="register-otp"
                      type="text"
                      inputMode="numeric"
                      value={registerData.otp}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                        setRegisterData({ ...registerData, otp: value });
                      }}
                      placeholder="123456"
                      className="text-center text-2xl tracking-widest"
                      maxLength={6}
                      dir="ltr"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setIsOTPSent(false)}
                      className="flex-1"
                    >
                      {t(language, 'back')}
                    </Button>
                    <Button
                      onClick={handleVerifyOTP}
                      className="flex-1 bg-primary hover:bg-primary/90"
                      disabled={isLoading || registerData.otp.length !== 6}
                    >
                      {isLoading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                      ) : (
                        t(language, 'confirm')
                      )}
                    </Button>
                  </div>

                  <Button
                    variant="ghost"
                    onClick={() => handleSendOTP(registerData.phone, true)}
                    className="w-full text-sm"
                  >
                    {language === 'ar' ? 'إعادة إرسال الرمز' : 'Resend Code'}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </TabsContent>
        </Tabs>

        <div className="mt-4 pt-4 border-t">
          <p className="text-xs text-center text-muted-foreground">
            {language === 'ar'
              ? 'بتسجيل الدخول، أنت توافق على شروط الخدمة وسياسة الخصوصية'
              : 'By logging in, you agree to our Terms of Service and Privacy Policy'}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
