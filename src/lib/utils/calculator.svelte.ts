export const symbols = [
  { value: 'audcad', label: 'AUDCAD' },
  { value: 'audchf', label: 'AUDCHF' },
  { value: 'audjpy', label: 'AUDJPY' },
  { value: 'audnzd', label: 'AUDNZD' },
  { value: 'audusd', label: 'AUDUSD' },

  { value: 'cadjpy', label: 'CADJPY' },

  { value: 'chfjpy', label: 'CHFJPY' },

  { value: 'euraud', label: 'EURAUD' },
  { value: 'eurcad', label: 'EURCAD' },
  { value: 'eurchf', label: 'EURCHF' },
  { value: 'eurgbp', label: 'EURGBP' },
  { value: 'eurjpy', label: 'EURJPY' },
  { value: 'eurnzd', label: 'EURNZD' },
  { value: 'eurusd', label: 'EURUSD' },

  { value: 'gbpaud', label: 'GBPAUD' },
  { value: 'gbpcad', label: 'GBPCAD' },
  { value: 'gbpchf', label: 'GBPCHF' },
  { value: 'gbpjpy', label: 'GBPJPY' },
  { value: 'gbpnzd', label: 'GBPNZD' },
  { value: 'gbpusd', label: 'GBPUSD' },

  { value: 'nzdcad', label: 'NZDCAD' },
  { value: 'nzdchf', label: 'NZDCHF' },
  { value: 'nzdjpy', label: 'NZDJPY' },
  { value: 'nzdusd', label: 'NZDUSD' },

  { value: 'usdcad', label: 'USDCAD' },
  { value: 'usdchf', label: 'USDCHF' },
  { value: 'usdjpy', label: 'USDJPY' },

  { value: 'xauusd', label: 'XAUUSD (Gold)' },
  { value: 'xagusd', label: 'XAGUSD (Silver)' },
  { value: 'uswti', label: 'USWTI (Oil)' }
];

const instruments = {
  forex: {
    contractSize: 100000,
    pipSize: 0.0001
  },
  jpy: {
    contractSize: 100000,
    pipSize: 0.01
  },
  xauusd: {
    contractSize: 100,
    pipSize: 0.01
  },
  xagusd: {
    contractSize: 5000,
    pipSize: 0.01
  },
  uswti: {
    contractSize: 1000,
    pipSize: 0.01
  }
};

const getInstrument = (symbol: string) => {
  if (symbol === 'xauusd') return instruments.xauusd;
  if (symbol === 'xagusd') return instruments.xagusd;
  if (symbol === 'uswti') return instruments.uswti;
  if (symbol.endsWith('jpy')) return instruments.jpy;

  return instruments.forex;
};

const pipValue = (price: number, pipSize: number, contractSize: number) => {
  return (pipSize / price) * contractSize;
};

type LotSizeCalculatorParams = {
  symbol: string;
  price: number;
  stopLossPips: number;
  riskAmount: number;
};

export function calculateLotSize({
  symbol,
  price,
  stopLossPips,
  riskAmount
}: LotSizeCalculatorParams) {
  const instrument = getInstrument(symbol);

  const valuePerPip = pipValue(price, instrument.pipSize, instrument.contractSize);

  const lotSize = riskAmount / (stopLossPips * valuePerPip);

  return Number(lotSize.toFixed(2));
}

type ATRUnit = 'price' | 'pips' | 'points';

type ConvertATRParams = {
  symbol: string;
  atr: number;
  from: ATRUnit;
  to: ATRUnit;
};

export function convertATR({
  symbol,
  atr,
  from,
  to
}: ConvertATRParams) {
  const instrument = getInstrument(symbol);
  const pipSize = instrument.pipSize;

  let priceValue: number;

  // normalize → price
  switch (from) {
    case 'price':
      priceValue = atr;
      break;

    case 'pips':
      priceValue = atr * pipSize;
      break;

    case 'points':
      priceValue = atr;
      break;

    default:
      throw new Error('Invalid ATR source unit');
  }

  // convert price → target
  switch (to) {
    case 'price':
      return priceValue;

    case 'pips':
      return priceValue / pipSize;

    case 'points':
      return priceValue;

    default:
      throw new Error('Invalid ATR target unit');
  }
}
