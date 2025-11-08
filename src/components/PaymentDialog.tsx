import { useState } from 'react';
import { CreditCard, Lock, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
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
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';

interface PaymentDialogProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  planDetails: {
    id: string;
    name: string;
    price: number;
    features: string[];
  };
  onSuccess: () => void;
}

export function PaymentDialog({
  language,
  isOpen,
  onClose,
  planDetails,
  onSuccess,
}: PaymentDialogProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    if (formatted.replace(/\s/g, '').length <= 16) {
      setCardData({ ...cardData, cardNumber: formatted });
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    if (formatted.replace('/', '').length <= 4) {
      setCardData({ ...cardData, expiryDate: formatted });
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    if (value.length <= 3) {
      setCardData({ ...cardData, cvv: value });
    }
  };

  const handleSubmit = () => {
    if (paymentMethod === 'card') {
      if (
        !cardData.cardNumber ||
        !cardData.cardName ||
        !cardData.expiryDate ||
        !cardData.cvv
      ) {
        toast.error(t(language, 'fillAllFields'));
        return;
      }

      if (cardData.cardNumber.replace(/\s/g, '').length !== 16) {
        toast.error(t(language, 'fillAllFields'));
        return;
      }

      if (cardData.cvv.length !== 3) {
        toast.error(t(language, 'fillAllFields'));
        return;
      }
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      toast.success(t(language, 'operationSuccess'), {
        icon: <CheckCircle2 className="w-5 h-5 text-green-600" />,
      });
      onSuccess();
      onClose();
      setCardData({
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: '',
      });
    }, 2000);
  };

  const taxAmount = planDetails.price * 0.05; // 5% tax
  const totalAmount = planDetails.price + taxAmount;
  const direction = getDirection(language);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] max-w-300px sm:max-w-3xl max-h-[90vh] overflow-y-auto" dir={direction}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className={`w-6 h-6 text-primary ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
            {t(language, 'completePayment')}
          </DialogTitle>
          <DialogDescription>
            {t(language, 'enterPaymentDetails')}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Payment Form */}
          <div className="md:col-span-3 space-y-6">
            {/* Security Notice */}
            <Card className="bg-muted/50 border-0">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-primary mt-0.5" />
                  <div className="text-sm">
                    <p className="text-muted-foreground">
                      {t(language, 'paymentSecure')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method Selection */}
            <div>
              <Label className="mb-3 block">
                {t(language, 'paymentMethod')}
              </Label>
              <RadioGroup
                value={paymentMethod}
                onValueChange={(value: 'card' | 'paypal') => setPaymentMethod(value)}
                className="space-y-3"
              >
                <div className="flex items-center space-x-2 space-x-reverse">
                  <RadioGroupItem value="card" id="card" />
                  <Label
                    htmlFor="card"
                    className="flex items-center gap-3 cursor-pointer flex-1 p-4 border rounded-lg"
                  >
                    <CreditCard className="w-5 h-5" />
                    <span>{t(language, 'creditDebitCard')}</span>
                    <div className="flex gap-2 mr-auto">
                      <div className="w-8 h-6 bg-gradient-to-r from-blue-600 to-blue-400 rounded" />
                      <div className="w-8 h-6 bg-gradient-to-r from-red-600 to-orange-400 rounded" />
                      <div className="w-8 h-6 bg-gradient-to-r from-gray-700 to-gray-500 rounded" />
                    </div>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 space-x-reverse">
                  <RadioGroupItem value="paypal" id="paypal" />
                  <Label
                    htmlFor="paypal"
                    className="flex items-center gap-3 cursor-pointer flex-1 p-4 border rounded-lg"
                  >
                    <div className="w-5 h-5 bg-blue-600 rounded-full" />
                    <span>PayPal</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Card Details Form */}
            {paymentMethod === 'card' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div>
                  <Label htmlFor="cardNumber" className="mb-3">
                    {t(language, 'cardNumber')}
                  </Label>
                  <Input
                    id="cardNumber"
                    value={cardData.cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="dir-ltr"
                  />
                </div>

                <div>
                  <Label htmlFor="cardName" className="mb-3">
                    {t(language, 'nameOnCard')}
                  </Label>
                  <Input
                    id="cardName"
                    value={cardData.cardName}
                    onChange={(e) =>
                      setCardData({ ...cardData, cardName: e.target.value })
                    }
                    placeholder={t(language, 'fullName')}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiryDate" className="mb-3">
                      {t(language, 'expiryDate')}
                    </Label>
                    <Input
                      id="expiryDate"
                      value={cardData.expiryDate}
                      onChange={handleExpiryChange}
                      placeholder="MM/YY"
                      maxLength={5}
                      className="dir-ltr"
                    />
                  </div>

                  <div>
                    <Label htmlFor="cvv" className="mb-3">{t(language, 'cvv')}</Label>
                    <Input
                      id="cvv"
                      type="password"
                      value={cardData.cvv}
                      onChange={handleCvvChange}
                      placeholder="123"
                      maxLength={3}
                      className="dir-ltr"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* PayPal Message */}
            {paymentMethod === 'paypal' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="pt-6 text-center">
                    <p className="text-sm text-blue-800 mb-4">
                      {t(language, 'enterPaymentDetails')}
                    </p>
                    <div className="w-24 h-8 bg-blue-600 rounded mx-auto" />
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="md:col-span-2">
            <Card className="sticky top-4">
              <CardContent className="pt-6 space-y-4">
                <div>
                  <h3 className="mb-2">
                    {t(language, 'orderSummary')}
                  </h3>
                  <Separator />
                </div>

                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <p className="">{planDetails.name}</p>
                      <Badge variant="outline" className="mt-1">
                        {planDetails.id === 'lifetime'
                          ? t(language, 'lifetime')
                          : planDetails.id === '1year'
                          ? t(language, 'oneYear')
                          : t(language, 'threeMonths')}
                      </Badge>
                    </div>
                    <p className="dir-ltr">${planDetails.price}</p>
                  </div>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {planDetails.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3 h-3 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {t(language, 'subtotal')}
                    </span>
                    <span className="dir-ltr">${planDetails.price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {t(language, 'tax')} (5%)
                    </span>
                    <span className="dir-ltr">${taxAmount.toFixed(2)}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between text-lg">
                  <span className="">
                    {t(language, 'total')}
                  </span>
                  <span className="text-primary dir-ltr">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>

                <Button
                  onClick={handleSubmit}
                  className="w-full bg-primary hover:bg-primary/90"
                  size="lg"
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className={`w-5 h-5 border-2 border-white border-t-transparent rounded-full ${language === 'ar' ? 'ml-2' : 'mr-2'}`}
                      />
                      {t(language, 'processing')}
                    </>
                  ) : (
                    <>
                      <Lock className={`w-5 h-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {t(language, 'payNow')}
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  {t(language, 'byClickingPay')}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
