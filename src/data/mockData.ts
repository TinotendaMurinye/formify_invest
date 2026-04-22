export interface ProfitHero {
  name: string;
  margin: number;
  turnover: number;
  revenue: number;
}

export interface POSData {
  uptime: number;
  syncErrors: number;
  dbErrors: number;
  hardwareErrors: number;
  batteryHealth: number;
  signalStrength: number;
}

export interface SME {
  id: string;
  name: string;
  sector: string;
  location: string;
  monthlyRevenue: number;
  creditScore: number;
  status: 'Active' | 'Warning' | 'Critical';
  profitHeroes: ProfitHero[];
  digitalVolume: number;
  cashVolume: number;
  posData: POSData;
  expenseRatio: number;
  joinDate: string;
}

export const smes: SME[] = [
{
  id: 'SME-2024-0019',
  name: 'Mutasa Dealer',
  sector: 'General Dealer',
  location: 'Rural',
  monthlyRevenue: 4231.47,
  creditScore: 72,
  status: 'Active',
  profitHeroes: [
  { name: 'Maize', margin: 22.5, turnover: 145, revenue: 1245.5 },
  { name: 'Fertilizer', margin: 18.2, turnover: 85, revenue: 980.25 }],

  digitalVolume: 1845.2,
  cashVolume: 2386.27,
  posData: {
    uptime: 94.2,
    syncErrors: 12,
    dbErrors: 2,
    hardwareErrors: 5,
    batteryHealth: 82,
    signalStrength: 45
  },
  expenseRatio: 68.4,
  joinDate: '2023-04-12'
},
{
  id: 'SME-2024-0021',
  name: 'Dube Fruits',
  sector: 'Fresh Produce',
  location: 'Urban Market',
  monthlyRevenue: 2874.92,
  creditScore: 65,
  status: 'Warning',
  profitHeroes: [
  { name: 'Bananas', margin: 35.4, turnover: 320, revenue: 845.3 },
  { name: 'Tomatoes', margin: 42.1, turnover: 410, revenue: 1120.45 }],

  digitalVolume: 890.45,
  cashVolume: 1984.47,
  posData: {
    uptime: 88.5,
    syncErrors: 28,
    dbErrors: 5,
    hardwareErrors: 1,
    batteryHealth: 95,
    signalStrength: 78
  },
  expenseRatio: 75.2,
  joinDate: '2023-08-05'
},
{
  id: 'SME-2024-0023',
  name: 'Moyo Hardware',
  sector: 'Hardware',
  location: 'Peri-Urban',
  monthlyRevenue: 8452.18,
  creditScore: 81,
  status: 'Active',
  profitHeroes: [
  { name: 'Cement', margin: 12.5, turnover: 540, revenue: 3450.0 },
  { name: 'Roofing Sheets', margin: 28.4, turnover: 120, revenue: 2180.5 }],

  digitalVolume: 6245.8,
  cashVolume: 2206.38,
  posData: {
    uptime: 99.1,
    syncErrors: 3,
    dbErrors: 0,
    hardwareErrors: 0,
    batteryHealth: 100,
    signalStrength: 92
  },
  expenseRatio: 52.8,
  joinDate: '2022-11-20'
},
{
  id: 'SME-2024-0025',
  name: 'Senga Tuckshop',
  sector: 'Convenience',
  location: 'Township',
  monthlyRevenue: 1642.35,
  creditScore: 58,
  status: 'Critical',
  profitHeroes: [
  { name: 'Airtime', margin: 8.0, turnover: 850, revenue: 680.0 },
  { name: 'Cooking Oil', margin: 15.5, turnover: 140, revenue: 425.5 }],

  digitalVolume: 420.15,
  cashVolume: 1222.2,
  posData: {
    uptime: 82.4,
    syncErrors: 45,
    dbErrors: 12,
    hardwareErrors: 8,
    batteryHealth: 45,
    signalStrength: 30
  },
  expenseRatio: 88.5,
  joinDate: '2024-01-15'
},
{
  id: 'SME-2024-0027',
  name: 'Bit-Wise Dev',
  sector: 'Tech Services',
  location: 'CBD',
  monthlyRevenue: 12384.65,
  creditScore: 88,
  status: 'Active',
  profitHeroes: [
  { name: 'Web Dev', margin: 75.0, turnover: 12, revenue: 6500.0 },
  { name: 'Mobile Apps', margin: 68.5, turnover: 5, revenue: 4200.0 }],

  digitalVolume: 11850.0,
  cashVolume: 534.65,
  posData: {
    uptime: 99.8,
    syncErrors: 1,
    dbErrors: 0,
    hardwareErrors: 0,
    batteryHealth: 98,
    signalStrength: 95
  },
  expenseRatio: 41.2,
  joinDate: '2022-03-10'
}];


export const ecosystemData = {
  totalLiquidity: smes.reduce((acc, sme) => acc + sme.monthlyRevenue, 0),
  aggregateScore:
  smes.reduce((acc, sme) => acc + sme.creditScore, 0) / smes.length,
  totalDigital: smes.reduce((acc, sme) => acc + sme.digitalVolume, 0),
  totalCash: smes.reduce((acc, sme) => acc + sme.cashVolume, 0)
};

export const monthlyTrendData = [
{ month: 'Jan', revenue: 24500, digital: 12000, cash: 12500 },
{ month: 'Feb', revenue: 25200, digital: 13500, cash: 11700 },
{ month: 'Mar', revenue: 26800, digital: 15200, cash: 11600 },
{ month: 'Apr', revenue: 27100, digital: 16800, cash: 10300 },
{ month: 'May', revenue: 28500, digital: 18900, cash: 9600 },
{ month: 'Jun', revenue: 29585, digital: 21251, cash: 8334 }];


export const digitalAdoptionData = [
{ month: 'Jan', smileCash: 45, bankTransfer: 35, mobileMoney: 20 },
{ month: 'Feb', smileCash: 48, bankTransfer: 34, mobileMoney: 18 },
{ month: 'Mar', smileCash: 52, bankTransfer: 32, mobileMoney: 16 },
{ month: 'Apr', smileCash: 58, bankTransfer: 30, mobileMoney: 12 },
{ month: 'May', smileCash: 65, bankTransfer: 25, mobileMoney: 10 },
{ month: 'Jun', smileCash: 72, bankTransfer: 20, mobileMoney: 8 }];


export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(value);
};