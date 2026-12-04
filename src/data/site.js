import copy from './copy.json';

export const languages = ['ur', 'en'];
export const canonicalRoot = 'https://kashif-umair.github.io/minhaj-model-school/';

export const ui = {
  en: {
    school:'Minhaj Model School', tag:'Learning · Character · Community', home:'Home', alumni:'Our Alumni', story:'Our school', values:'Our values', skip:'Skip to content', navigation:'Main navigation', menu:'Menu',
    hero:['Strong foundations.', 'Bright futures.'], summary:'A school community where learning, curiosity and confidence grow together.', meet:'Meet our alumni', about:'About our school', photo:'Illustrative photo', photoAlt:'Two students writing in notebooks, seen from above',
    back:'Back to alumni', profile:'View profile', role:'Current designation', company:'Current company', years:'Years at school', bio:'About', arrow:'→',
  },
  ur: {
    school:'منہاج ماڈل اسکول', tag:'تعلیم، کردار اور برادری', home:'صفحۂ اول', alumni:'ہمارے سابق طلبہ', story:'ہمارا اسکول', values:'ہماری اقدار', skip:'اصل مواد پر جائیں', navigation:'مرکزی نیویگیشن', menu:'مینو',
    hero:['مضبوط بنیادیں۔', 'روشن مستقبل۔'], summary:'ایک اسکولی برادری جہاں علم، تجسس اور اعتماد ساتھ ساتھ بڑھتے ہیں۔', meet:'سابق طلبہ سے ملیے', about:'ہمارے بارے میں', photo:'تمثیلی تصویر', photoAlt:'اوپر سے لی گئی دو طلبہ کی تصویر جو نوٹ بک میں لکھ رہے ہیں',
    back:'سابق طلبہ کی فہرست پر جائیں', profile:'پروفائل دیکھیں', role:'موجودہ عہدہ', company:'موجودہ ادارہ', years:'اسکول میں گزارے سال', bio:'تعارف', arrow:'←',
  },
};
export const schoolCopy = copy;
export const other = (lang) => lang === 'ur' ? 'en' : 'ur';
