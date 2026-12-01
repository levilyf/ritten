import Feather from '@expo/vector-icons/Feather';

export type IconName = keyof typeof Feather.glyphMap;

export function AppIcon({ name, size = 20, color }: {
  name: IconName;
  size?: number;
  color: string;
}) {
  return <Feather name={name} size={size} color={color} />;
}

export function categoryIconName(categoryName?: string | null): IconName {
  const value = (categoryName ?? '').toLowerCase();
  if (/grocer|supermarket/.test(value)) return 'shopping-cart';
  if (/food|restaurant|dining|coffee/.test(value)) return 'coffee';
  if (/shop|cloth|fashion|purchase/.test(value)) return 'shopping-bag';
  if (/travel|transport|fuel|petrol|flight|taxi/.test(value)) return 'truck';
  if (/home|rent|house|utility|electric/.test(value)) return 'home';
  if (/health|medical|doctor|pharmacy|fitness/.test(value)) return 'heart';
  if (/education|book|school|course/.test(value)) return 'book-open';
  if (/entertain|movie|game|music/.test(value)) return 'film';
  if (/salary|income|freelance|business/.test(value)) return 'briefcase';
  if (/transfer/.test(value)) return 'repeat';
  if (/saving|goal|investment/.test(value)) return 'target';
  return 'tag';
}
