import { useState } from 'react';
import { QrCode, Camera, CheckCircle2, XCircle, Scan } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { t, Language } from '../lib/i18n';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

interface QRScannerProps {
  language: Language;
  onScanSuccess?: (data: { boothId: string; exhibitorName: string; points: number }) => void;
}

interface ScanHistory {
  id: string;
  boothId: string;
  exhibitorName: string;
  timestamp: Date;
  points: number;
}

export function QRScanner({ language, onScanSuccess }: QRScannerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanHistory, setScanHistory] = useState<ScanHistory[]>([
    {
      id: '1',
      boothId: 'A-101',
      exhibitorName: 'Premium Foods Co.',
      timestamp: new Date(Date.now() - 3600000),
      points: 10,
    },
    {
      id: '2',
      boothId: 'B-205',
      exhibitorName: 'Global Beverages Ltd.',
      timestamp: new Date(Date.now() - 7200000),
      points: 10,
    },
  ]);

  const handleScan = () => {
    setIsScanning(true);

    // Simulate QR code scanning
    setTimeout(() => {
      const mockScanData = {
        boothId: `${String.fromCharCode(65 + Math.floor(Math.random() * 5))}-${Math.floor(Math.random() * 300) + 100}`,
        exhibitorName: ['Tech Solutions Inc.', 'Smart Devices Co.', 'Innovation Hub', 'Digital Factory'][Math.floor(Math.random() * 4)],
        points: 10,
      };

      const newScan: ScanHistory = {
        id: Date.now().toString(),
        ...mockScanData,
        timestamp: new Date(),
      };

      setScanHistory((prev) => [newScan, ...prev]);
      setIsScanning(false);
      
      toast.success(
        language === 'ar'
          ? `تم مسح الكود بنجاح! حصلت على ${mockScanData.points} نقاط`
          : `Scan successful! You earned ${mockScanData.points} points`,
        {
          icon: <CheckCircle2 className="w-5 h-5 text-green-600" />,
        }
      );

      onScanSuccess?.(mockScanData);
    }, 2000);
  };

  const totalPoints = scanHistory.reduce((sum, scan) => sum + scan.points, 0);

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-accent hover:bg-accent/90 text-accent-foreground"
      >
        <QrCode className="w-5 h-5 mr-2" />
        {t(language, 'scanQR')}
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <QrCode className="w-6 h-6 text-primary" />
              {t(language, 'scanQR')}
            </DialogTitle>
            <DialogDescription>
              {language === 'ar'
                ? 'امسح رموز QR الموجودة في الأجنحة لكسب نقاط الولاء'
                : 'Scan QR codes at exhibitor booths to earn loyalty points'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Scanner Section */}
            <Card className="border-primary/20">
              <CardContent className="pt-6">
                <div className="relative aspect-square max-w-md mx-auto bg-secondary rounded-lg overflow-hidden">
                  {isScanning ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="relative w-64 h-64">
                        {/* Scanning Animation */}
                        <div className="absolute inset-0 border-2 border-primary rounded-lg" />
                        <motion.div
                          animate={{ y: [0, 240, 0] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                          className="absolute inset-x-0 h-1 bg-accent shadow-lg shadow-accent/50"
                        />
                        {/* Corner Markers */}
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary" />
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary" />
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary" />
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary" />
                      </div>
                      <div className="absolute bottom-4 left-0 right-0 text-center">
                        <p className="text-sm text-muted-foreground">
                          {language === 'ar' ? 'جاري المسح...' : 'Scanning...'}
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                      <Camera className="w-16 h-16 text-muted-foreground mb-4" />
                      <h3 className="text-xl mb-2">
                        {language === 'ar' ? 'جاهز للمسح' : 'Ready to Scan'}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-6">
                        {language === 'ar'
                          ? 'ضع رمز QR داخل الإطار'
                          : 'Position the QR code within the frame'}
                      </p>
                      <Button
                        onClick={handleScan}
                        size="lg"
                        className="bg-primary hover:bg-primary/90"
                      >
                        <Scan className="w-5 h-5 mr-2" />
                        {language === 'ar' ? 'ابدأ المسح' : 'Start Scanning'}
                      </Button>
                    </div>
                  )}
                </div>

                {/* Points Display */}
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-3 rounded-full">
                    <span className="text-sm text-muted-foreground">
                      {language === 'ar' ? 'إجمالي النقاط:' : 'Total Points:'}
                    </span>
                    <span className="text-2xl text-accent">{totalPoints}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Scan History */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {language === 'ar' ? 'سجل المسح' : 'Scan History'}
                </CardTitle>
                <CardDescription>
                  {language === 'ar'
                    ? `${scanHistory.length} عملية مسح`
                    : `${scanHistory.length} scans`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <AnimatePresence>
                    {scanHistory.map((scan) => (
                      <motion.div
                        key={scan.id}
                        initial={{ opacity: 0, x: language === 'ar' ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: language === 'ar' ? 20 : -20 }}
                        className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="mb-1">{scan.exhibitorName}</h4>
                            <p className="text-sm text-muted-foreground">
                              {language === 'ar' ? 'الجناح' : 'Booth'} {scan.boothId} •{' '}
                              {new Date(scan.timestamp).toLocaleTimeString(
                                language === 'ar' ? 'ar-SA' : 'en-US',
                                {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                }
                              )}
                            </p>
                          </div>
                        </div>
                        <Badge className="bg-accent text-accent-foreground">
                          +{scan.points} {language === 'ar' ? 'نقطة' : 'pts'}
                        </Badge>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="bg-muted/50">
              <CardContent className="pt-6">
                <h4 className="mb-3 flex items-center gap-2">
                  <span>💡</span>
                  <span>{language === 'ar' ? 'نصائح للحصول على المزيد من النقاط' : 'Tips to Earn More Points'}</span>
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'امسح رمز QR في كل جناح تزوره'
                        : 'Scan the QR code at every booth you visit'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'أجب على الأسئلة التفاعلية في صفحة الهبوط'
                        : 'Answer interactive questions on landing pages'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'استعرض المواد الإعلانية الكاملة للعارضين'
                        : 'View complete promotional materials from exhibitors'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'كل نقطة تقربك من الفوز بجوائز قيمة!'
                        : 'Every point brings you closer to winning valuable prizes!'}
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
