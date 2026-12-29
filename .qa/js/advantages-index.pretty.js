import{
  d as ae,
  D as L,
  ch as ne,
  o as u,
  c as g,
  p as n,
  F as H,
  n as e,
  y as o,
  _ as se,
  C as oe,
  l as A,
  E as _e,
  s as f,
  x as B,
  a1 as we,
  b as X,
  t as l,
  v as Q,
  N as K,
  aB as re,
  aw as de,
  P as W,
  a as ie,
  S as ve,
  Q as ce,
  al as fe,
  af as ge,
  ah as me,
  ai as ye,
  L as ke,
  az as be,
  aE as Ae,
  aD as Ee,
  V as $e,
  aF as Ce
}from"./index-87b322fb.js";import{
  T as De
}from"./TablePagination-44cde2b3.js";import{
  C as Ve
}from"./ConfirmDeleteManagerDialog-f85a9397.js";import{
  i as Se,
  r as xe,
  a as te,
  b as Pe
}from"./advantagesStore-4c24db02.js";import{
  n as le
}from"./toast-eeae9b3d.js";import{
  b as Ie
}from"./validators-b14f90e1.js";import{
  V as he
}from"./VDialog-d06e9945.js";import{
  V as Te
}from"./VDataTableServer-bf515997.js";import"./VForm-4c39e3d1.js";import"./form-55668c50.js";import"./VTextField-0a25674a.js";import"./VSelect-5d63176b.js";import"./VList-28c6a7e3.js";import"./createSimpleFunctional-44052aae.js";import"./VAvatar-cdc35700.js";import"./VDivider-24bd21fc.js";import"./VCheckboxBtn-acc29163.js";import"./VSelectionControl-38cab5ae.js";import"./VChip-8bb2e18a.js";import"./filter-c67effdc.js";const Me=["src","width","height"],Be=["width","height","innerHTML"],Le={
  class:"advantage-icon-plain"
},Ue=["width","height","innerHTML"],ze=ae({
  __name:"AdvantageIcon",
  props:{
    icon:{
      type:[String,
      null],
      required:!1,
      default:""
    },
    size:{
      type:[Number,
      String],
      required:!1,
      default:20
    },
    fallback:{
      type:String,
      required:!1,
      default:"star-outline"
    }
  },
  setup(S){
    const v=S,
    b=L(()=>{
      const t=v.size;if(typeof t=="number")return t;const r=parseInt(String(t),
      10);return isNaN(r)?20:r
    }),
    s=L(()=>Se(v.icon)),
    x=L(()=>s.value?xe(v.icon):""),
    k=L(()=>{
      if(s.value)return null;const t=ne(v.icon);return t||null
    }),
    p=L(()=>ne(v.fallback||"star-outline")||ne("star-outline")),
    $=L(()=>{
      const t=v.icon?String(v.icon).trim():"";return!t||s.value||k.value?!1:t.length<=4
    });return(t,
    r)=>(u(),
    g(H,
    null,
    [n(" 1. Legacy Image URL/path "),
    s.value?(u(),
    g("img",
    {
      key:0,
      src:x.value,
      width:b.value,
      height:b.value,
      class:"advantage-icon-img",
      alt:""
    },
    null,
    8,
    Me)):k.value?(u(),
    g(H,
    {
      key:1
    },
    [n(" 2. Valid MDI Icon from local dataset "),
    (u(),
    g("svg",
    {
      xmlns:"http://www.w3.org/2000/svg",
      viewBox:"0 0 24 24",
      width:b.value,
      height:b.value,
      class:"advantage-icon-svg",
      "aria-hidden":"true",
      role:"img",
      innerHTML:k.value
    },
    null,
    8,
    Be))],
    2112)):$.value?(u(),
    g(H,
    {
      key:2
    },
    [n(" 3. Short Emoji / Plain text character "),
    e("span",
    Le,
    o(v.icon),
    1)],
    2112)):(u(),
    g(H,
    {
      key:3
    },
    [n(" 4. Default Fallback Icon (star-outline) "),
    (u(),
    g("svg",
    {
      xmlns:"http://www.w3.org/2000/svg",
      viewBox:"0 0 24 24",
      width:b.value,
      height:b.value,
      class:"advantage-icon-svg",
      "aria-hidden":"true",
      role:"img",
      innerHTML:p.value
    },
    null,
    8,
    Ue))],
    2112))],
    2112))
  }
});const I=se(ze,[["__scopeId","data-v-9697dd1c"],["__file","/home/runner/work/1/s/src/modules/websiteAdvantages/components/AdvantageIcon.vue"]]),Ne=["dir"],qe={
  class:"advantage-icon-picker__preview-badge"
},Fe={
  class:"advantage-icon-picker__value-text"
},Re={
  key:0,
  class:"advantage-icon-picker__name",
  dir:"ltr"
},He={
  key:1,
  class:"advantage-icon-picker__placeholder"
},Oe={
  class:"advantage-icon-picker__actions"
},je=["title"],Ke=["dir"],We={
  class:"advantage-icon-dropdown__search-box"
},Qe={
  class:"advantage-icon-dropdown__search-input-wrap"
},Ge=["placeholder","onKeydown"],Xe={
  key:0,
  class:"advantage-icon-dropdown__custom-action"
},Ye={
  class:"advantage-icon-dropdown__custom-preview"
},Je={
  class:"advantage-icon-dropdown__custom-name",
  dir:"ltr"
},Ze={
  class:"advantage-icon-dropdown__categories"
},et=["onClick"],tt={
  class:"advantage-icon-dropdown__grid-container"
},at={
  key:0,
  class:"advantage-icon-dropdown__grid"
},st=["title","onClick"],it={
  class:"text-center"
},ot={
  class:"font-weight-bold"
},nt={
  class:"text-caption text-ltr"
},lt={
  class:"advantage-icon-dropdown__empty"
},rt={
  class:"mb-2 text-sm text-medium-emphasis"
},dt={
  class:"advantage-icon-dropdown__footer"
},ct={
  class:"advantage-icon-dropdown__manual-box"
},ut={
  class:"advantage-icon-dropdown__manual-label"
},pt={
  class:"advantage-icon-dropdown__manual-input-wrap"
},gt={
  class:"advantage-icon-dropdown__manual-preview"
},_t=["placeholder","onKeydown"],vt=["disabled"],mt={
  class:"advantage-icon-dropdown__footer-hint"
},yt=ae({
  __name:"AdvantageIconPicker",
  props:{
    modelValue:{
      type:String,
      required:!1,
      default:""
    },
    hasError:{
      type:Boolean,
      required:!1,
      default:!1
    },
    placeholder:{
      type:String,
      required:!1,
      default:""
    }
  },
  emits:["update:modelValue"],
  setup(S,
  {
    emit:v
  }){
    const b=S,
    {
      t:s,
      locale:x
    }=oe(),
    k=A(!1),
    p=A(""),
    $=A("all"),
    t=A(""),
    r=[{
      name:"mdi:rocket-launch",
      titleAr:"انطلاق وسرعة",
      titleEn:"Rocket Launch",
      category:"features",
      keywords:"rocket launch fast speed صاروخ انطلاق سرعة أداء سريع"
    },
    {
      name:"mdi:star",
      titleAr:"نجمة مميزة",
      titleEn:"Star",
      category:"features",
      keywords:"star favorite rating نجمة مفضل تقييم مميز"
    },
    {
      name:"mdi:star-outline",
      titleAr:"نجمة مفرغة",
      titleEn:"Star Outline",
      category:"features",
      keywords:"star outline نجمة تقييم"
    },
    {
      name:"mdi:shield-check",
      titleAr:"حماية موثوقة",
      titleEn:"Shield Check",
      category:"features",
      keywords:"shield check secure trust درع حماية أمان موثوق"
    },
    {
      name:"mdi:lightning-bolt",
      titleAr:"سرعة فائقة",
      titleEn:"Lightning Bolt",
      category:"features",
      keywords:"lightning bolt speed fast برق سرعة كفاءة طاقة"
    },
    {
      name:"mdi:fire",
      titleAr:"الأكثر طلباً",
      titleEn:"Trending / Fire",
      category:"features",
      keywords:"fire hot trending رائج حار إقبال نار"
    },
    {
      name:"mdi:trophy",
      titleAr:"كأس الجودة",
      titleEn:"Trophy",
      category:"features",
      keywords:"trophy award cup win كأس بطولة جائزة إنجاز"
    },
    {
      name:"mdi:crown",
      titleAr:"باقة مميزة",
      titleEn:"Crown",
      category:"features",
      keywords:"crown vip king premium تاج مميز ملكي فخم"
    },
    {
      name:"mdi:medal",
      titleAr:"وسام التميز",
      titleEn:"Medal",
      category:"features",
      keywords:"medal award badge وسام ميدالية تكريم"
    },
    {
      name:"mdi:check-decagram",
      titleAr:"اعتماد رسمي",
      titleEn:"Verified",
      category:"features",
      keywords:"verified badge check موثق رسمي اعتماد صحيح"
    },
    {
      name:"mdi:diamond-stone",
      titleAr:"قيمة مضافة",
      titleEn:"Diamond",
      category:"features",
      keywords:"diamond precious value الماس جوهرة قيمة"
    },
    {
      name:"mdi:sparkles",
      titleAr:"حلول ذكية",
      titleEn:"Sparkles",
      category:"features",
      keywords:"sparkles ai magic smart ذكاء بريق تميز ابتكار"
    },
    {
      name:"mdi:heart",
      titleAr:"تجربة محبوبة",
      titleEn:"Heart",
      category:"features",
      keywords:"heart love care قلب محبة رضا عملاء"
    },
    {
      name:"mdi:thumb-up",
      titleAr:"جودة معتمدة",
      titleEn:"Thumbs Up",
      category:"features",
      keywords:"thumb up like approve إعجاب موافقة جودة ممتاز"
    },
    {
      name:"mdi:bell-ring",
      titleAr:"إشعارات لحظية",
      titleEn:"Bell Notifications",
      category:"features",
      keywords:"bell ring alert notification جرس تنبيه إشعار لحظي"
    },
    {
      name:"mdi:bullhorn",
      titleAr:"تسويق وإعلانات",
      titleEn:"Bullhorn",
      category:"features",
      keywords:"bullhorn announce marketing تسويق إعلان مكبر صوت"
    },
    {
      name:"mdi:gift",
      titleAr:"عروض وهدايا",
      titleEn:"Gift",
      category:"features",
      keywords:"gift bonus reward هدية مكافأة بونص خصم"
    },
    {
      name:"mdi:compass",
      titleAr:"توجيه واستكشاف",
      titleEn:"Compass",
      category:"features",
      keywords:"compass guide direction بوصلة توجيه استكشاف مسار"
    },
    {
      name:"mdi:cash-register",
      titleAr:"نقاط البيع والكاشير",
      titleEn:"Cash Register",
      category:"pos",
      keywords:"pos cash register cashier كاشير نقاط بيع جهاز محاسبة"
    },
    {
      name:"mdi:store",
      titleAr:"إدارة المتاجر",
      titleEn:"Store",
      category:"pos",
      keywords:"store shop market محل متجر دكان متجر إلكتروني"
    },
    {
      name:"mdi:storefront",
      titleAr:"واجهة المحل",
      titleEn:"Storefront",
      category:"pos",
      keywords:"storefront shop facade فرع واجهة متجر معرض"
    },
    {
      name:"mdi:cart",
      titleAr:"سلة المشتريات",
      titleEn:"Shopping Cart",
      category:"pos",
      keywords:"cart shopping basket عربة سلة مشتريات تسوق طلبات"
    },
    {
      name:"mdi:cart-check",
      titleAr:"إتمام الطلب",
      titleEn:"Cart Check",
      category:"pos",
      keywords:"cart check done order سلة مكتملة إتمام بيع شراء"
    },
    {
      name:"mdi:barcode-scan",
      titleAr:"قارئ الباركود",
      titleEn:"Barcode Scanner",
      category:"pos",
      keywords:"barcode scan reader باركود مسح قراءة باركود منتجات"
    },
    {
      name:"mdi:qrcode-scan",
      titleAr:"مسح رمز QR",
      titleEn:"QR Code Scan",
      category:"pos",
      keywords:"qrcode scan qr كود كيو ار فاتورة إلكترونية مسح"
    },
    {
      name:"mdi:receipt",
      titleAr:"الفواتير والإيصالات",
      titleEn:"Receipt",
      category:"pos",
      keywords:"receipt invoice bill فاتورة إيصال سند قبض طباعة"
    },
    {
      name:"mdi:tag",
      titleAr:"التسعير والباركود",
      titleEn:"Price Tag",
      category:"pos",
      keywords:"tag price label سعر تسعير بطاقة صنف ملصق"
    },
    {
      name:"mdi:sale",
      titleAr:"العروض والخصومات",
      titleEn:"Discount & Sale",
      category:"pos",
      keywords:"sale discount offer تخفيض خصم عرض تنزيلات بروموكود"
    },
    {
      name:"mdi:currency-usd",
      titleAr:"عملات ومدفوعات",
      titleEn:"Currency",
      category:"pos",
      keywords:"currency usd money dollar عملة دولار فلوس مدفوعات"
    },
    {
      name:"mdi:cash",
      titleAr:"الدفع النقدي",
      titleEn:"Cash",
      category:"pos",
      keywords:"cash money paper نقد كاش سيولة دراهم أموال"
    },
    {
      name:"mdi:cash-multiple",
      titleAr:"إدارة النقدية",
      titleEn:"Cash Multiple",
      category:"pos",
      keywords:"cash multiple صندوق خزينة يومية نقدية ميزانية"
    },
    {
      name:"mdi:credit-card",
      titleAr:"مدفوعات إلكترونية",
      titleEn:"Credit Card",
      category:"pos",
      keywords:"credit card payment مدى فيزا بطاقة بنكية دفع شبكة"
    },
    {
      name:"mdi:wallet",
      titleAr:"المحفظة الإلكترونية",
      titleEn:"Digital Wallet",
      category:"pos",
      keywords:"wallet balance credit محفظة رصيد حساب إيداع"
    },
    {
      name:"mdi:bank",
      titleAr:"الحسابات البنكية",
      titleEn:"Bank",
      category:"pos",
      keywords:"bank account transfer بنك مصرف تحويل بنكي حساب"
    },
    {
      name:"mdi:scale",
      titleAr:"الميزان الإلكتروني",
      titleEn:"Digital Scale",
      category:"pos",
      keywords:"scale weight gram ميزان وزن جرام كيلو لحوم خضار"
    },
    {
      name:"mdi:truck-delivery",
      titleAr:"الشحن والتوصيل",
      titleEn:"Delivery Truck",
      category:"pos",
      keywords:"delivery truck shipping شحن توصيل ديليفري مندوب نقل"
    },
    {
      name:"mdi:package-variant-closed",
      titleAr:"إدارة المخزون",
      titleEn:"Inventory Package",
      category:"pos",
      keywords:"package box inventory warehouse مخزون مستودع طرد بضائع"
    },
    {
      name:"mdi:monitor",
      titleAr:"شاشة وحاسوب",
      titleEn:"Monitor",
      category:"tech",
      keywords:"monitor screen desktop pc شاشة حاسوب كمبيوتر مكتبي عرض"
    },
    {
      name:"mdi:laptop",
      titleAr:"حاسوب محمول",
      titleEn:"Laptop",
      category:"tech",
      keywords:"laptop portable notebook لابتوب جهاز متنقل محمول"
    },
    {
      name:"mdi:tablet",
      titleAr:"أجهزة لوحية (تابلت)",
      titleEn:"Tablet",
      category:"tech",
      keywords:"tablet ipad touch تابلت ايباد لوحي لمس"
    },
    {
      name:"mdi:cellphone",
      titleAr:"تطبيقات الجوال",
      titleEn:"Mobile App",
      category:"tech",
      keywords:"cellphone mobile phone smartphone جوال هاتف موبايل ذكي"
    },
    {
      name:"mdi:printer",
      titleAr:"طابعات وتقارير",
      titleEn:"Printer",
      category:"tech",
      keywords:"printer print paper طابعة تقارير ورق طباعة ليزر"
    },
    {
      name:"mdi:printer-pos",
      titleAr:"طابعة الفواتير الحرارية",
      titleEn:"POS Receipt Printer",
      category:"tech",
      keywords:"printer pos thermal receipt طابعة فواتير حرارية كاشير إيصالات"
    },
    {
      name:"mdi:database",
      titleAr:"قواعد البيانات",
      titleEn:"Database",
      category:"tech",
      keywords:"database data storage sql قاعدة بيانات حفظ بيانات أرشفة"
    },
    {
      name:"mdi:server",
      titleAr:"خوادم مستقرة",
      titleEn:"Server",
      category:"tech",
      keywords:"server hosting network خادم سيرفر استضافة استقرار شبكة"
    },
    {
      name:"mdi:cloud",
      titleAr:"حلول سحابية",
      titleEn:"Cloud System",
      category:"tech",
      keywords:"cloud saas online سحابة نظام سحابي أونلاين كلاود"
    },
    {
      name:"mdi:cloud-sync",
      titleAr:"مزامنة فورية",
      titleEn:"Cloud Sync",
      category:"tech",
      keywords:"cloud sync real-time مزامنة فورية تحديث سحابي ربط لحظي"
    },
    {
      name:"mdi:cloud-upload",
      titleAr:"نسخ احتياطي آمن",
      titleEn:"Cloud Backup",
      category:"tech",
      keywords:"cloud upload backup نسخ احتياطي حفظ أمان رفع"
    },
    {
      name:"mdi:wifi",
      titleAr:"اتصال شبكي فائق",
      titleEn:"WiFi",
      category:"tech",
      keywords:"wifi wireless internet network واي فاي شبكة إنترنت اتصال"
    },
    {
      name:"mdi:bluetooth",
      titleAr:"اتصال بلوتوث",
      titleEn:"Bluetooth",
      category:"tech",
      keywords:"bluetooth connect wireless بلوتوث اتصال لاسلكي أجهزة"
    },
    {
      name:"mdi:cpu-64-bit",
      titleAr:"معالجة عالية السرعة",
      titleEn:"Fast CPU",
      category:"tech",
      keywords:"cpu processor chip معالج سرعة معالجة بيانات تقنية حديثة"
    },
    {
      name:"mdi:harddisk",
      titleAr:"سعة تخزينية غير محدودة",
      titleEn:"Storage Hard Disk",
      category:"tech",
      keywords:"harddisk storage capacity قرص صلب مساحة تخزين هارد"
    },
    {
      name:"mdi:power-plug",
      titleAr:"ربط وتكامل API",
      titleEn:"Plugin & API",
      category:"tech",
      keywords:"power plug integration api ربط تكامل برامج قابس ملحق"
    },
    {
      name:"mdi:chart-bar",
      titleAr:"تقارير بيانية",
      titleEn:"Bar Chart",
      category:"analytics",
      keywords:"chart bar statistics reports رسم بياني أعمدة تقارير إحصاء"
    },
    {
      name:"mdi:chart-line",
      titleAr:"مؤشرات الأداء",
      titleEn:"Line Chart",
      category:"analytics",
      keywords:"chart line analytics kpi مؤشر أداء نمو بياني خطي"
    },
    {
      name:"mdi:chart-pie",
      titleAr:"توزيع المبيعات",
      titleEn:"Pie Chart",
      category:"analytics",
      keywords:"chart pie distribution نسبة توزيع قطاعات مبيعات رسم دائري"
    },
    {
      name:"mdi:chart-timeline-variant",
      titleAr:"تقارير تفصيلية",
      titleEn:"Timeline Analytics",
      category:"analytics",
      keywords:"timeline stats analytics تقرير زمني فترات أرباح تفصيلي"
    },
    {
      name:"mdi:trending-up",
      titleAr:"نمو مستمر للأرباح",
      titleEn:"Trending Up",
      category:"analytics",
      keywords:"trending up growth profit نمو أرباح تصاعد تطور زيادة مبيعات"
    },
    {
      name:"mdi:finance",
      titleAr:"إدارة مالية متكاملة",
      titleEn:"Finance & Accounting",
      category:"analytics",
      keywords:"finance money accounting مالية محاسبة قيود أرباح خسائر"
    },
    {
      name:"mdi:calculator",
      titleAr:"حسابات دقيقة",
      titleEn:"Calculator",
      category:"analytics",
      keywords:"calculator math calculate آلة حاسبة حساب دقيق ضرائب ضريبة"
    },
    {
      name:"mdi:file-document",
      titleAr:"فواتير ومستندات",
      titleEn:"Documents",
      category:"analytics",
      keywords:"file document pdf report مستند وثيقة ملف أوراق عقود"
    },
    {
      name:"mdi:clipboard-text",
      titleAr:"جرد وقوائم أعمال",
      titleEn:"Audit & Checklist",
      category:"analytics",
      keywords:"clipboard checklist audit جرد تقرير متابعة قائمة مهام"
    },
    {
      name:"mdi:briefcase",
      titleAr:"إدارة الأعمال",
      titleEn:"Business Suitcase",
      category:"analytics",
      keywords:"briefcase business work حقيبة أعمال شركات مؤسسات إدارة"
    },
    {
      name:"mdi:poll",
      titleAr:"استطلاعات وإحصائيات",
      titleEn:"Poll & Stats",
      category:"analytics",
      keywords:"poll vote survey stats إحصاء استبيان بيانات أرقام"
    },
    {
      name:"mdi:table",
      titleAr:"جداول تفصيلية",
      titleEn:"Data Tables",
      category:"analytics",
      keywords:"table spreadsheet excel جداول بيانات إكسل تصدير قيود"
    },
    {
      name:"mdi:account",
      titleAr:"حسابات المستخدمين",
      titleEn:"User Account",
      category:"users",
      keywords:"user account profile شخص مستخدم حساب عميل فرد"
    },
    {
      name:"mdi:account-group",
      titleAr:"إدارة فريق العمل",
      titleEn:"Staff & Team",
      category:"users",
      keywords:"team staff group users موظفين كادر فريق عمل مستخدمين متعددين"
    },
    {
      name:"mdi:account-tie",
      titleAr:"صلاحيات المدراء",
      titleEn:"Managers & Roles",
      category:"users",
      keywords:"manager boss admin tie مدير مسؤول صلاحيات إشراف أدمن"
    },
    {
      name:"mdi:account-multiple-check",
      titleAr:"إدارة العملاء والموردين",
      titleEn:"Clients & Vendors",
      category:"users",
      keywords:"clients customers vendors عملاء موردين قاعدة زبائن ولاء"
    },
    {
      name:"mdi:face-agent",
      titleAr:"خدمة عملاء ممتازة",
      titleEn:"Customer Support",
      category:"users",
      keywords:"agent customer service support خدمة عملاء ممثل دعم استفسارات"
    },
    {
      name:"mdi:headset",
      titleAr:"دعم فني متواصل 24/7",
      titleEn:"Technical Support",
      category:"users",
      keywords:"headset support call center سماعة مركز اتصال مساعدة فنية"
    },
    {
      name:"mdi:phone",
      titleAr:"اتصال هاتفي مباشر",
      titleEn:"Phone Call",
      category:"users",
      keywords:"phone call hotline هاتف اتصال رقم موحد مكالمة مباشر"
    },
    {
      name:"mdi:email",
      titleAr:"مراسلات بريدية",
      titleEn:"Email Messaging",
      category:"users",
      keywords:"email mail envelope بريد إلكتروني رسائل إيميل إشعارات"
    },
    {
      name:"mdi:message-text",
      titleAr:"رسائل نصية SMS",
      titleEn:"SMS Messages",
      category:"users",
      keywords:"sms message text chat رسالة نصية قصيرة تنبيهات عملاء"
    },
    {
      name:"mdi:chat",
      titleAr:"محادثة فورية",
      titleEn:"Live Chat",
      category:"users",
      keywords:"chat live talk شات دردشة حوار محادثة فورية"
    },
    {
      name:"mdi:handshake",
      titleAr:"شراكات واتفاقيات",
      titleEn:"Partnership",
      category:"users",
      keywords:"handshake partner deal شراكة اتفاقية تعاون مصافحة نجاح"
    },
    {
      name:"mdi:help-circle",
      titleAr:"مركز المساعدة والأسئلة",
      titleEn:"Help & FAQ",
      category:"users",
      keywords:"help faq questions مساعدة أسئلة شائعة استفسار دليل استخدام"
    },
    {
      name:"mdi:cog",
      titleAr:"إعدادات وتخصيص",
      titleEn:"Settings & Config",
      category:"security",
      keywords:"cog gear settings config تروس إعدادات ضبط خيارات تخصيص"
    },
    {
      name:"mdi:tune",
      titleAr:"تخصيص متقدم",
      titleEn:"Customization Tune",
      category:"security",
      keywords:"tune slider filter تخصيص دقيق تحكم معايير فلاتر"
    },
    {
      name:"mdi:tools",
      titleAr:"صيانة وأدوات",
      titleEn:"Tools & Maintenance",
      category:"security",
      keywords:"tools repair maintenance أدوات عدة تصليح صيانة تحديث"
    },
    {
      name:"mdi:shield",
      titleAr:"حماية وتشفير البيانات",
      titleEn:"Security Shield",
      category:"security",
      keywords:"shield security safe protect حماية تشفير أمان درع وقاية"
    },
    {
      name:"mdi:lock",
      titleAr:"أمان وسرية تامة",
      titleEn:"Lock & Privacy",
      category:"security",
      keywords:"lock secure password قفل سرية كلمة مرور خصوصية"
    },
    {
      name:"mdi:key",
      titleAr:"مفاتيح وصلاحيات الدخول",
      titleEn:"Access Keys",
      category:"security",
      keywords:"key access authentication مفتاح صلاحية دخول تفويض"
    },
    {
      name:"mdi:security",
      titleAr:"نظام حماية متكامل",
      titleEn:"Full Security",
      category:"security",
      keywords:"security badge safe نظام أمني حماية متقدمة استقرار"
    },
    {
      name:"mdi:eye",
      titleAr:"مراقبة وشفافية",
      titleEn:"Monitoring & Logs",
      category:"security",
      keywords:"eye view watch surveillance عين مراقبة سجل عمليات شفافية"
    },
    {
      name:"mdi:refresh",
      titleAr:"تحديثات دورية مجانية",
      titleEn:"Auto Updates",
      category:"security",
      keywords:"refresh reload update sync تحديث دوري تجديد تلقائي مستمر"
    },
    {
      name:"mdi:download",
      titleAr:"تصدير وتنزيل البيانات",
      titleEn:"Download & Export",
      category:"security",
      keywords:"download export save تحميل تنزيل تصدير ملفات استخراج"
    },
    {
      name:"mdi:upload",
      titleAr:"استيراد سهل للمنتجات",
      titleEn:"Upload & Import",
      category:"security",
      keywords:"upload import file رفع استيراد ملفات إضافة سريعة"
    },
    {
      name:"mdi:clock-outline",
      titleAr:"توفير الوقت والجهد",
      titleEn:"Time Saving",
      category:"security",
      keywords:"clock time fast 24/7 وقت ساعة سرعة توفير زمن إنجاز"
    },
    {
      name:"mdi:calendar",
      titleAr:"جدولة ومواعيد دقيقة",
      titleEn:"Calendar & Scheduling",
      category:"security",
      keywords:"calendar schedule date تقويم مواعيد جدول تواريخ حجوزات"
    },
    {
      name:"mdi:speedometer",
      titleAr:"أداء عالي السرعة",
      titleEn:"High Performance",
      category:"security",
      keywords:"speedometer speed performance عداد سرعة كفاءة خفة أداء"
    }],
    E=[{
      id:"all",
      titleAr:"الكل",
      titleEn:"All"
    },
    {
      id:"features",
      titleAr:"ميزات وشارات",
      titleEn:"Features"
    },
    {
      id:"pos",
      titleAr:"نقاط بيع وتجارة",
      titleEn:"POS & Store"
    },
    {
      id:"tech",
      titleAr:"أجهزة وتقنية",
      titleEn:"Devices & Tech"
    },
    {
      id:"analytics",
      titleAr:"إحصائيات ومالية",
      titleEn:"Analytics"
    },
    {
      id:"users",
      titleAr:"مستخدمين وخدمة",
      titleEn:"Users & Team"
    },
    {
      id:"security",
      titleAr:"أمان وإعدادات",
      titleEn:"Security & Tools"
    }],
    T=L({
      get:()=>b.modelValue||"",
      set:a=>v("update:modelValue",
      a)
    }),
    U=L(()=>{
      var y;const a=(y=b.modelValue)==null?void 0:y.trim();return a?te(a)||a:""
    }),
    P=L(()=>{
      var y,
      d;const a=((y=p.value)==null?void 0:y.trim())||((d=t.value)==null?void 0:d.trim());return a?te(a)||(a.startsWith("mdi:")?a:`mdi:${a}`):""
    }),
    z=L(()=>{
      const a=p.value.trim().toLowerCase(),
      y=$.value;return r.filter(d=>{
        if(y!=="all"&&d.category!==y)return!1;if(a){
          const F=d.name.toLowerCase().includes(a),
          O=d.titleAr.toLowerCase().includes(a),
          D=d.titleEn.toLowerCase().includes(a),
          G=d.keywords.toLowerCase().includes(a);return F||O||D||G
        }return!0
      })
    }),
    N=a=>{
      v("update:modelValue",
      a),
      k.value=!1
    },
    q=()=>{
      const a=p.value.trim()||t.value.trim();if(!a)return;const y=te(a)||(a.startsWith("mdi:")?a:`mdi:${a}`);v("update:modelValue",
      y),
      p.value="",
      t.value="",
      k.value=!1
    },
    c=L(()=>{
      const a=t.value.trim();return a?te(a)||(a.startsWith("mdi:")?a:`mdi:${a}`):"mdi:help-circle-outline"
    }),
    _=()=>{
      const a=t.value.trim();if(!a)return;const y=te(a)||(a.startsWith("mdi:")?a:`mdi:${a}`);v("update:modelValue",
      y),
      t.value="",
      p.value="",
      k.value=!1
    },
    m=a=>{
      a&&a.stopPropagation(),
      v("update:modelValue",
      "")
    };return _e(k,
    a=>{
      a&&(p.value="",
      t.value="")
    }),
    (a,
    y)=>(u(),
    g("div",
    {
      class:"advantage-icon-picker",
      dir:l(x)==="ar"?"rtl":"ltr"
    },
    [f(fe,
    {
      modelValue:k.value,
      "onUpdate:modelValue":y[3]||(y[3]=d=>k.value=d),
      "close-on-content-click":!1,
      location:"bottom start",
      offset:"6",
      "min-width":"320",
      "max-width":"440",
      "z-index":"3200"
    },
    {
      activator:B(({
        props:d
      })=>[e("div",
      we(d,
      {
        class:["advantage-icon-picker__trigger",
        {
          "advantage-icon-picker__trigger--error":a.hasError,
          "advantage-icon-picker__trigger--active":k.value
        }]
      }),
      [n(" Leading Icon Badge "),
      e("div",
      qe,
      [U.value?(u(),
      X(I,
      {
        key:0,
        icon:U.value,
        size:20,
        class:"text-primary"
      },
      null,
      8,
      ["icon"])):(u(),
      X(I,
      {
        key:1,
        icon:"image-search-outline",
        size:18,
        class:"advantage-icon-picker__placeholder-icon"
      }))]),
      n(" Value Display / Placeholder "),
      e("div",
      Fe,
      [T.value?(u(),
      g("span",
      Re,
      o(T.value),
      1)):(u(),
      g("span",
      He,
      o(a.placeholder||l(s)("select_icon_or_type",
      "اختر أيقونة أو اكتب اسمها...")),
      1))]),
      n(" Actions: Clear + Chevron "),
      e("div",
      Oe,
      [T.value?(u(),
      g("button",
      {
        key:0,
        type:"button",
        class:"advantage-icon-picker__clear-btn",
        title:l(s)("clear_selection",
        "مسح"),
        onClick:m
      },
      [f(I,
      {
        icon:"close",
        size:14
      })],
      8,
      je)):n("v-if",
      !0),
      f(I,
      {
        icon:"chevron-down",
        size:18,
        class:Q(["advantage-icon-picker__chevron",
        {
          "advantage-icon-picker__chevron--open":k.value
        }])
      },
      null,
      8,
      ["class"])])],
      16)]),
      default:B(()=>[e("div",
      {
        class:"advantage-icon-dropdown",
        dir:l(x)==="ar"?"rtl":"ltr"
      },
      [n(" 1. Search Bar "),
      e("div",
      We,
      [e("div",
      Qe,
      [f(I,
      {
        icon:"magnify",
        size:18,
        class:"advantage-icon-dropdown__search-icon"
      }),
      K(e("input",
      {
        "onUpdate:modelValue":y[0]||(y[0]=d=>p.value=d),
        type:"text",
        class:"advantage-icon-dropdown__search-input",
        placeholder:l(s)("search_icon_placeholder",
        "ابحث باسم الأيقونة أو المعنى (مثل: star, store)..."),
        onKeydown:re(de(q,
        ["prevent"]),
        ["enter"])
      },
      null,
      40,
      Ge),
      [[W,
      p.value]]),
      p.value?(u(),
      g("button",
      {
        key:0,
        type:"button",
        class:"advantage-icon-dropdown__clear-search",
        onClick:y[1]||(y[1]=d=>p.value="")
      },
      [f(I,
      {
        icon:"close",
        size:14
      })])):n("v-if",
      !0)])]),
      n(" 2. Custom Input / Typed Match Action Bar "),
      p.value.trim()?(u(),
      g("div",
      Xe,
      [e("div",
      Ye,
      [f(I,
      {
        icon:P.value,
        size:20,
        class:"text-primary"
      },
      null,
      8,
      ["icon"]),
      e("span",
      Je,
      o(P.value),
      1)]),
      e("button",
      {
        type:"button",
        class:"advantage-icon-dropdown__custom-btn",
        onClick:q
      },
      [f(I,
      {
        icon:"check",
        size:14,
        class:"me-1"
      }),
      e("span",
      null,
      o(l(s)("use_this_icon",
      "استخدام هذا الاسم")),
      1)])])):n("v-if",
      !0),
      n(" 3. Category Filter Pills "),
      e("div",
      Ze,
      [(u(),
      g(H,
      null,
      ie(E,
      d=>e("button",
      {
        key:d.id,
        type:"button",
        class:Q(["advantage-icon-dropdown__cat-pill",
        {
          "advantage-icon-dropdown__cat-pill--active":$.value===d.id
        }]),
        onClick:F=>$.value=d.id
      },
      o(l(x)==="ar"?d.titleAr:d.titleEn),
      11,
      et)),
      64))]),
      n(" 4. Icons Grid "),
      e("div",
      tt,
      [z.value.length>0?(u(),
      g("div",
      at,
      [(u(!0),
      g(H,
      null,
      ie(z.value,
      d=>(u(),
      g("button",
      {
        key:d.name,
        type:"button",
        class:Q(["advantage-icon-dropdown__icon-btn",
        {
          "advantage-icon-dropdown__icon-btn--selected":T.value===d.name
        }]),
        title:`${l(x)==="ar"?d.titleAr:d.titleEn} (${d.name})`,
        onClick:F=>N(d.name)
      },
      [f(I,
      {
        icon:d.name,
        size:22
      },
      null,
      8,
      ["icon"]),
      f(ve,
      {
        activator:"parent",
        location:"top"
      },
      {
        default:B(()=>[e("div",
        it,
        [e("div",
        ot,
        o(l(x)==="ar"?d.titleAr:d.titleEn),
        1),
        e("div",
        nt,
        o(d.name),
        1)])]),
        _:2
      },
      1024)],
      10,
      st))),
      128))])):(u(),
      g(H,
      {
        key:1
      },
      [n(" Empty State "),
      e("div",
      lt,
      [f(I,
      {
        icon:"information-outline",
        size:28,
        class:"mb-1 text-medium-emphasis"
      }),
      e("p",
      rt,
      o(l(s)("no_matching_icons",
      "لم نجد أيقونة مطابقة لهذا البحث")),
      1),
      e("button",
      {
        type:"button",
        class:"advantage-icon-dropdown__empty-btn",
        onClick:q
      },
      [f(I,
      {
        icon:P.value,
        size:18,
        class:"me-1"
      },
      null,
      8,
      ["icon"]),
      e("span",
      null,
      [ce(o(l(s)("use_custom_name",
      "استخدام الاسم:"))+" ",
      1),
      e("strong",
      null,
      o(P.value),
      1)])])])],
      2112))]),
      n(" 5. Footer: Direct Manual Entry Guide & Custom Add Input "),
      e("div",
      dt,
      [e("div",
      ct,
      [e("span",
      ut,
      o(l(s)("or_add_custom_icon_name",
      "أو أضف اسم أيقونة يدوياً من المكتبة:")),
      1),
      e("div",
      pt,
      [e("div",
      gt,
      [f(I,
      {
        icon:c.value,
        size:18,
        class:"text-primary"
      },
      null,
      8,
      ["icon"])]),
      K(e("input",
      {
        "onUpdate:modelValue":y[2]||(y[2]=d=>t.value=d),
        type:"text",
        class:"advantage-icon-dropdown__manual-input",
        placeholder:l(x)==="ar"?"mdi:store أو rocket...":"mdi:store or rocket...",
        dir:"ltr",
        onKeydown:re(de(_,
        ["prevent"]),
        ["enter"])
      },
      null,
      40,
      _t),
      [[W,
      t.value]]),
      e("button",
      {
        type:"button",
        class:"advantage-icon-dropdown__manual-btn",
        disabled:!t.value.trim(),
        onClick:_
      },
      [f(I,
      {
        icon:"plus",
        size:14,
        class:"me-1"
      }),
      e("span",
      null,
      o(l(s)("add",
      "إضافة")),
      1)],
      8,
      vt)])]),
      e("div",
      mt,
      [f(I,
      {
        icon:"lightbulb-outline",
        size:14,
        class:"me-1 text-primary"
      }),
      e("span",
      null,
      o(l(s)("icon_custom_hint",
      "يمكنك كتابة أي اسم أيقونة مثل: mdi:store أو mdi:chart-bar وسيتم تطبيقها مباشرة.")),
      1)])])],
      8,
      Ke)]),
      _:1
    },
    8,
    ["modelValue"])],
    8,
    Ne))
  }
});const ht=se(yt,[["__file","/home/runner/work/1/s/src/modules/websiteAdvantages/components/AdvantageIconPicker.vue"]]),wt=S=>(me("data-v-bc519a95"),S=S(),ye(),S),ft=["dir"],kt={
  class:"ds-dialog__header"
},bt={
  class:"ds-dialog__title"
},At=["aria-label"],Et=wt(()=>e("svg",{
  width:"14",
  height:"14",
  viewBox:"0 0 14 14",
  fill:"none",
  xmlns:"http://www.w3.org/2000/svg"
},[e("path",{
  d:"M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5",
  stroke:"currentColor",
  "stroke-width":"1.4",
  "stroke-linecap":"round",
  "stroke-linejoin":"round"
})],-1)),$t=[Et],Ct={
  class:"ds-dialog__body"
},Dt={
  class:"ds-row"
},Vt={
  class:"ds-field"
},St={
  class:"ds-label"
},xt={
  key:0,
  class:"ds-error"
},Pt={
  class:"ds-field"
},It={
  class:"ds-label"
},Tt={
  key:0,
  class:"ds-error"
},Mt={
  class:"ds-row"
},Bt={
  class:"ds-field"
},Lt={
  class:"ds-label"
},Ut=["placeholder"],zt={
  key:0,
  class:"ds-error"
},Nt={
  class:"ds-field"
},qt={
  class:"ds-label"
},Ft=["placeholder"],Rt={
  key:0,
  class:"ds-error"
},Ht={
  class:"ds-row"
},Ot={
  class:"ds-field"
},jt={
  class:"ds-label"
},Kt=["placeholder"],Wt={
  key:0,
  class:"ds-error"
},Qt={
  class:"ds-field"
},Gt={
  class:"ds-label"
},Xt=["placeholder"],Yt={
  key:0,
  class:"ds-error"
},Jt={
  class:"ds-field"
},Zt={
  class:"ds-label"
},ea={
  class:"advantage-modal__points-input-box"
},ta=["placeholder","onKeydown"],aa={
  key:0,
  class:"advantage-modal__points-list"
},sa=["onClick"],ia={
  class:"ds-dialog__footer"
},oa=["disabled"],na=["disabled"],la=ae({
  __name:"AdvantageAddEditDialog",
  props:{
    isDialogVisible:{
      type:Boolean,
      required:!0
    },
    advantageData:{
      type:[Object,
      null],
      required:!1,
      default:null
    }
  },
  emits:["update:isDialogVisible",
  "success"],
  setup(S,
  {
    emit:v
  }){
    const b=S,
    {
      t:s,
      locale:x
    }=oe(),
    k=L(()=>{
      var c;return!!((c=b.advantageData)!=null&&c.slug)
    }),
    p=A(!1),
    $=A(""),
    t=A({
      slug:"",
      icon:"",
      title_ar:"",
      title_en:"",
      description_ar:"",
      description_en:"",
      points:[]
    }),
    r=A({
      
    }),
    E=()=>{
      t.value={
        slug:"",
        icon:"",
        title_ar:"",
        title_en:"",
        description_ar:"",
        description_en:"",
        points:[]
      },
      $.value="",
      r.value={
        
      }
    },
    T=()=>{
      var c,
      _,
      m,
      a,
      y,
      d,
      F,
      O;if(b.advantageData){
        const D=b.advantageData;t.value={
          slug:D.slug||"",
          icon:D.icon!=null?String(D.icon):"",
          title_ar:((_=(c=D.translation)==null?void 0:c.title)==null?void 0:_.ar)||D.title||"",
          title_en:((a=(m=D.translation)==null?void 0:m.title)==null?void 0:a.en)||"",
          description_ar:((d=(y=D.translation)==null?void 0:y.description)==null?void 0:d.ar)||D.description||"",
          description_en:((O=(F=D.translation)==null?void 0:F.description)==null?void 0:O.en)||"",
          points:Array.isArray(D.points)?[...D.points]:[]
        }
      }else E();$.value="",
      r.value={
        
      }
    };_e(()=>b.isDialogVisible,
    c=>{
      c?T():E()
    },
    {
      immediate:!0
    });const U=()=>{
      v("update:isDialogVisible",
      !1)
    },
    P=()=>{
      const c=$.value.trim();c&&(t.value.points.push(c),
      $.value="")
    },
    z=c=>{
      t.value.points.splice(c,
      1)
    },
    N=()=>{
      r.value={
        
      };let c=!0;const _=t.value.slug.trim(),
      m=Ie(_,
      s);return _?m!==!0&&(r.value.slug=String(m),
      c=!1):(r.value.slug=s("required",
      "هذا الحقل مطلوب"),
      c=!1),
      t.value.icon.trim()||(r.value.icon=s("required",
      "هذا الحقل مطلوب"),
      c=!1),
      t.value.title_ar.trim()||(r.value.title_ar=s("required",
      "هذا الحقل مطلوب"),
      c=!1),
      t.value.title_en.trim()||(r.value.title_en=s("required",
      "هذا الحقل مطلوب"),
      c=!1),
      t.value.description_ar.trim()||(r.value.description_ar=s("required",
      "هذا الحقل مطلوب"),
      c=!1),
      t.value.description_en.trim()||(r.value.description_en=s("required",
      "هذا الحقل مطلوب"),
      c=!1),
      c
    },
    q=async()=>{
      var _,
      m,
      a,
      y,
      d,
      F,
      O,
      D,
      G;if(!N())return;p.value=!0;const c=new FormData;c.append("slug",
      t.value.slug.trim()),
      c.append("icon",
      t.value.icon.trim()),
      c.append("title[ar]",
      t.value.title_ar.trim()),
      c.append("title[en]",
      t.value.title_en.trim()),
      c.append("description[ar]",
      t.value.description_ar.trim()),
      c.append("description[en]",
      t.value.description_en.trim()),
      t.value.points.forEach((M,
      w)=>{
        M.trim()&&c.append(`points[${w}]`,
        M.trim())
      });try{
        if(k.value&&((_=b.advantageData)!=null&&_.slug)){
          c.append("_method",
          "PUT");const M=await ge.post(`/advantage/advantages/${b.advantageData.slug}`,
          c);le(((m=M.data)==null?void 0:m.message)||s("success"),
          ((a=M.data)==null?void 0:a.status)||"success")
        }else{
          const M=await ge.post("/advantage/advantages",
          c);le(((y=M.data)==null?void 0:y.message)||s("success"),
          ((d=M.data)==null?void 0:d.status)||"success")
        }v("update:isDialogVisible",
        !1),
        v("success")
      }catch(M){
        const w=((O=(F=M.response)==null?void 0:F.data)==null?void 0:O.body)||{
          
        },
        h=((G=(D=M.response)==null?void 0:D.data)==null?void 0:G.message)||s("something_went_wrong");le(h,
        "error"),
        typeof w=="object"&&Object.entries(w).forEach(([i,
        V])=>{
          Array.isArray(V)?r.value[i]=V[0]:typeof V=="string"&&(r.value[i]=V)
        })
      }finally{
        p.value=!1
      }
    };return(c,
    _)=>(u(),
    X(he,
    {
      "model-value":b.isDialogVisible,
      width:"588",
      persistent:"",
      "onUpdate:modelValue":_[7]||(_[7]=m=>v("update:isDialogVisible",
      m))
    },
    {
      default:B(()=>[e("div",
      {
        class:"ds-dialog",
        dir:l(x)==="ar"?"rtl":"ltr"
      },
      [n(" Header (Node 1:26385: height 53.5px) "),
      e("div",
      kt,
      [e("h3",
      bt,
      o(k.value?l(s)("edit_advantage",
      "تعديل ميزة"):l(s)("add_advantage",
      "إضافة ميزة")),
      1),
      n(" Close X Button "),
      e("button",
      {
        type:"button",
        class:"ds-dialog__close",
        "aria-label":l(s)("close"),
        onClick:U
      },
      $t,
      8,
      At)]),
      n(" Body (Node 1:26391) "),
      e("div",
      Ct,
      [n(" Row 1: الرابط + الأيقون (emoji) (Node 1:26393) "),
      e("div",
      Dt,
      [e("div",
      Vt,
      [e("label",
      St,
      o(l(s)("link",
      "الرابط")),
      1),
      K(e("input",
      {
        "onUpdate:modelValue":_[0]||(_[0]=m=>t.value.slug=m),
        type:"text",
        placeholder:"fast-delivery",
        class:Q(["ds-control",
        {
          "ds-control--error":!!r.value.slug
        }]),
        dir:"ltr"
      },
      null,
      2),
      [[W,
      t.value.slug]]),
      r.value.slug?(u(),
      g("span",
      xt,
      o(r.value.slug),
      1)):n("v-if",
      !0)]),
      e("div",
      Pt,
      [e("label",
      It,
      o(l(s)("icon",
      "الأيقونة")),
      1),
      f(ht,
      {
        modelValue:t.value.icon,
        "onUpdate:modelValue":_[1]||(_[1]=m=>t.value.icon=m),
        "has-error":!!r.value.icon
      },
      null,
      8,
      ["modelValue",
      "has-error"]),
      r.value.icon?(u(),
      g("span",
      Tt,
      o(r.value.icon),
      1)):n("v-if",
      !0)])]),
      n(" Row 2: العنوان (عربي) + Title (English) (Node 1:26405) "),
      e("div",
      Mt,
      [e("div",
      Bt,
      [e("label",
      Lt,
      o(l(s)("title_ar",
      "العنوان (عربي)")),
      1),
      K(e("input",
      {
        "onUpdate:modelValue":_[2]||(_[2]=m=>t.value.title_ar=m),
        type:"text",
        placeholder:l(s)("enter_title_ar",
        "العنوان (عربي)"),
        class:Q(["ds-control",
        {
          "ds-control--error":!!r.value.title_ar
        }])
      },
      null,
      10,
      Ut),
      [[W,
      t.value.title_ar]]),
      r.value.title_ar?(u(),
      g("span",
      zt,
      o(r.value.title_ar),
      1)):n("v-if",
      !0)]),
      e("div",
      Nt,
      [e("label",
      qt,
      o(l(s)("title_en",
      "Title (English)")),
      1),
      K(e("input",
      {
        "onUpdate:modelValue":_[3]||(_[3]=m=>t.value.title_en=m),
        type:"text",
        placeholder:l(s)("enter_title_en",
        "Title (English)"),
        class:Q(["ds-control",
        {
          "ds-control--error":!!r.value.title_en
        }]),
        dir:"ltr"
      },
      null,
      10,
      Ft),
      [[W,
      t.value.title_en]]),
      r.value.title_en?(u(),
      g("span",
      Rt,
      o(r.value.title_en),
      1)):n("v-if",
      !0)])]),
      n(" Row 3: الوصف (عربي) + Description (English) (Node 1:26417) "),
      e("div",
      Ht,
      [e("div",
      Ot,
      [e("label",
      jt,
      o(l(s)("description_ar",
      "الوصف (عربي)")),
      1),
      K(e("textarea",
      {
        "onUpdate:modelValue":_[4]||(_[4]=m=>t.value.description_ar=m),
        rows:"3",
        placeholder:l(s)("enter_description_ar",
        "الوصف (عربي)"),
        class:Q(["ds-control",
        {
          "ds-control--error":!!r.value.description_ar
        }])
      },
      null,
      10,
      Kt),
      [[W,
      t.value.description_ar]]),
      r.value.description_ar?(u(),
      g("span",
      Wt,
      o(r.value.description_ar),
      1)):n("v-if",
      !0)]),
      e("div",
      Qt,
      [e("label",
      Gt,
      o(l(s)("description_en",
      "Description (English)")),
      1),
      K(e("textarea",
      {
        "onUpdate:modelValue":_[5]||(_[5]=m=>t.value.description_en=m),
        rows:"3",
        placeholder:l(s)("enter_description_en",
        "Description (English)"),
        class:Q(["ds-control",
        {
          "ds-control--error":!!r.value.description_en
        }]),
        dir:"ltr"
      },
      null,
      10,
      Xt),
      [[W,
      t.value.description_en]]),
      r.value.description_en?(u(),
      g("span",
      Yt,
      o(r.value.description_en),
      1)):n("v-if",
      !0)])]),
      n(" Row 4: النقاط (Node 1:26428) "),
      e("div",
      Jt,
      [e("label",
      Zt,
      o(l(s)("points",
      "النقاط")),
      1),
      e("div",
      ea,
      [K(e("input",
      {
        "onUpdate:modelValue":_[6]||(_[6]=m=>$.value=m),
        type:"text",
        placeholder:l(s)("write_point_then_enter",
        "اكتب نقطة ثم Enter"),
        class:"advantage-modal__point-input",
        onKeydown:re(de(P,
        ["prevent"]),
        ["enter"])
      },
      null,
      40,
      ta),
      [[W,
      $.value]]),
      e("button",
      {
        type:"button",
        class:"advantage-modal__point-add-btn",
        onClick:P
      },
      o(l(s)("add",
      "إضافة")),
      1)]),
      n(" Added Points Tags "),
      t.value.points.length>0?(u(),
      g("div",
      aa,
      [(u(!0),
      g(H,
      null,
      ie(t.value.points,
      (m,
      a)=>(u(),
      g("span",
      {
        key:a,
        class:"advantage-modal__point-chip"
      },
      [e("span",
      null,
      o(m),
      1),
      e("button",
      {
        type:"button",
        class:"advantage-modal__point-remove",
        onClick:y=>z(a)
      },
      " ✕ ",
      8,
      sa)]))),
      128))])):n("v-if",
      !0)])]),
      n(" Footer "),
      e("div",
      ia,
      [e("button",
      {
        type:"button",
        class:"ds-btn ds-btn--outline",
        disabled:p.value,
        onClick:U
      },
      o(l(s)("cancel",
      "إلغاء")),
      9,
      oa),
      e("button",
      {
        type:"button",
        class:"ds-btn ds-btn--primary",
        disabled:p.value,
        onClick:q
      },
      o(p.value?"...":l(s)("save",
      "حفظ")),
      9,
      na)])],
      8,
      ft)]),
      _:1
    },
    8,
    ["model-value"]))
  }
});const ra=se(la,[["__scopeId","data-v-bc519a95"],["__file","/home/runner/work/1/s/src/modules/websiteAdvantages/components/dialogs/AdvantageAddEditDialog.vue"]]),da=S=>(me("data-v-b91da2ac"),S=S(),ye(),S),ca=["dir"],ua={
  class:"ds-dialog__header"
},pa={
  class:"ds-dialog__title"
},ga=["aria-label"],_a=da(()=>e("svg",{
  width:"14",
  height:"14",
  viewBox:"0 0 14 14",
  fill:"none",
  xmlns:"http://www.w3.org/2000/svg"
},[e("path",{
  d:"M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5",
  stroke:"currentColor",
  "stroke-width":"1.4",
  "stroke-linecap":"round",
  "stroke-linejoin":"round"
})],-1)),va=[_a],ma={
  class:"ds-dialog__body"
},ya={
  class:"advantage-view__icon"
},ha={
  class:"ds-info ds-panel"
},wa={
  class:"ds-info__label"
},fa={
  class:"ds-info__value"
},ka={
  class:"ds-info ds-panel"
},ba={
  class:"ds-info__label"
},Aa={
  class:"ds-info__value",
  dir:"ltr"
},Ea={
  class:"ds-info ds-panel"
},$a={
  class:"ds-info__label"
},Ca={
  class:"ds-info__value",
  dir:"ltr"
},Da={
  class:"ds-info ds-panel"
},Va={
  class:"ds-info__label"
},Sa={
  class:"ds-info__value"
},xa={
  key:0,
  class:"ds-info ds-panel"
},Pa={
  class:"ds-info__label"
},Ia={
  class:"ds-info__value advantage-view__points"
},Ta=ae({
  __name:"AdvantageViewDialog",
  props:{
    isDialogVisible:{
      type:Boolean,
      required:!0
    },
    advantageData:{
      type:[Object,
      null],
      required:!1,
      default:null
    }
  },
  emits:["update:isDialogVisible"],
  setup(S,
  {
    emit:v
  }){
    const b=S,
    {
      t:s,
      locale:x
    }=oe(),
    k=()=>{
      v("update:isDialogVisible",
      !1)
    };return(p,
    $)=>(u(),
    X(he,
    {
      "model-value":b.isDialogVisible,
      width:"336",
      "onUpdate:modelValue":$[0]||($[0]=t=>v("update:isDialogVisible",
      t))
    },
    {
      default:B(()=>{
        var t,
        r,
        E,
        T,
        U,
        P,
        z,
        N;return[p.advantageData?(u(),
        g("div",
        {
          key:0,
          class:"ds-dialog",
          dir:l(x)==="ar"?"rtl":"ltr"
        },
        [n(" Header "),
        e("div",
        ua,
        [e("h3",
        pa,
        o(l(s)("advantage_details",
        "تفاصيل الميزة")),
        1),
        e("button",
        {
          type:"button",
          class:"ds-dialog__close",
          "aria-label":l(s)("close"),
          onClick:k
        },
        va,
        8,
        ga)]),
        n(" Body "),
        e("div",
        ma,
        [n(" Top Icon / Emoji (Node 1:27080) "),
        e("div",
        ya,
        [f(I,
        {
          icon:(t=p.advantageData)==null?void 0:t.icon,
          size:36,
          class:"text-primary"
        },
        null,
        8,
        ["icon"])]),
        n(" Card 1: العنوان (Node 1:27083) "),
        e("div",
        ha,
        [e("span",
        wa,
        o(l(s)("title_ar",
        "العنوان (عربي)")),
        1),
        e("span",
        fa,
        o(((E=(r=p.advantageData.translation)==null?void 0:r.title)==null?void 0:E.ar)||p.advantageData.title||"-"),
        1)]),
        n(" Card 2: Title (English) (Node 1:27089) "),
        e("div",
        ka,
        [e("span",
        ba,
        o(l(s)("title_en",
        "Title (English)")),
        1),
        e("span",
        Aa,
        o(((U=(T=p.advantageData.translation)==null?void 0:T.title)==null?void 0:U.en)||"-"),
        1)]),
        n(" Card 3: الرابط (Node 1:27095) "),
        e("div",
        Ea,
        [e("span",
        $a,
        o(l(s)("link",
        "الرابط")),
        1),
        e("span",
        Ca,
        o(p.advantageData.slug||"-"),
        1)]),
        n(" Card 4: الوصف (Node 1:27101) "),
        e("div",
        Da,
        [e("span",
        Va,
        o(l(s)("description",
        "الوصف")),
        1),
        e("span",
        Sa,
        o(((z=(P=p.advantageData.translation)==null?void 0:P.description)==null?void 0:z.ar)||p.advantageData.description||"-"),
        1)]),
        n(" Optional: النقاط (Points) if any "),
        (N=p.advantageData.points)!=null&&N.length?(u(),
        g("div",
        xa,
        [e("span",
        Pa,
        o(l(s)("points",
        "النقاط")),
        1),
        e("ul",
        Ia,
        [(u(!0),
        g(H,
        null,
        ie(p.advantageData.points,
        (q,
        c)=>(u(),
        g("li",
        {
          key:c
        },
        o(q),
        1))),
        128))])])):n("v-if",
        !0)])],
        8,
        ca)):n("v-if",
        !0)]
      }),
      _:1
    },
    8,
    ["model-value"]))
  }
});const Ma=se(Ta,[["__scopeId","data-v-b91da2ac"],["__file","/home/runner/work/1/s/src/modules/websiteAdvantages/components/dialogs/AdvantageViewDialog.vue"]]),Ba={
  class:"advantages-page"
},La={
  class:"advantages-table-wrapper"
},Ua={
  class:"advantages-table-card"
},za={
  class:"ds-empty"
},Na={
  class:"ds-empty__icon"
},qa={
  class:"ds-empty__title"
},Fa={
  class:"ds-empty__hint"
},Ra=["title"],Ha={
  class:"advantages-table__title-cell"
},Oa={
  class:"advantages-table__icon-box"
},ja={
  class:"advantages-table__title-texts"
},Ka=["title"],Wa=["title"],Qa={
  class:"advantages-table__desc-wrapper"
},Ga=["title"],Xa={
  class:"advantages-table__date"
},Ya=ae({
  __name:"index",
  setup(S){
    const{
      t:v
    }=oe(),
    b=Pe(),
    s=[{
      title:"home"
    },
    {
      title:"website"
    },
    {
      title:"advantages"
    }],
    x=A(""),
    k=A(0),
    p=A(1),
    $=A([]),
    t=A(!0),
    r=A(!1),
    E=A({
      page:1,
      itemsPerPage:10,
      sortBy:[],
      groupBy:[],
      search:void 0
    }),
    T=A(!1),
    U=A(!1),
    P=A(null),
    z=A(!1),
    N=A(""),
    q=A(""),
    c=A(!1),
    _=L(()=>[{
      title:v("link",
      "الرابط"),
      key:"slug",
      sortable:!1,
      width:"16%"
    },
    {
      title:v("title",
      "العنوان"),
      key:"title",
      sortable:!1,
      width:"26%"
    },
    {
      title:v("description",
      "الوصف"),
      key:"description",
      sortable:!1,
      width:"32%"
    },
    {
      title:v("created_at",
      "تم الإنشاء في"),
      key:"created_at",
      sortable:!1,
      width:"14%"
    },
    {
      title:v("actions",
      "الإجراءات"),
      key:"actions",
      sortable:!1,
      width:"12%",
      align:"center"
    }]),
    m=w=>{
      if(!w)return"-";try{
        const h=new Date(w);if(isNaN(h.getTime()))return w;const i=h.getFullYear(),
        V=String(h.getMonth()+1).padStart(2,
        "0"),
        R=String(h.getDate()).padStart(2,
        "0");return`${i}-${V}-${R}`
      }catch{
        return w
      }
    },
    a=async()=>{
      var w,
      h,
      i,
      V,
      R;t.value=!0,
      r.value=!0;try{
        const C=(h=(await b.fetchAdvantages({
          search:((w=x.value)==null?void 0:w.trim())||void 0,
          page:E.value.page,
          per_page:E.value.itemsPerPage
        })).data.body)==null?void 0:h.advantages;$.value=(C==null?void 0:C.data)||[],
        k.value=((i=C==null?void 0:C.paginate)==null?void 0:i.total)||0,
        p.value=((V=C==null?void 0:C.paginate)==null?void 0:V.last_page)||1,
        (R=C==null?void 0:C.paginate)!=null&&R.current_page&&(E.value.page=C.paginate.current_page)
      }catch(j){
        console.error("Fetch advantages error",
        j),
        $.value=[],
        k.value=0,
        p.value=1
      }finally{
        t.value=!1,
        r.value=!1
      }
    },
    y=()=>{
      E.value.page=1,
      a()
    },
    d=w=>{
      t.value||(E.value.page=w,
      a())
    },
    F=()=>{
      P.value=null,
      T.value=!0
    },
    O=w=>{
      P.value=w,
      T.value=!0
    },
    D=w=>{
      P.value=w,
      U.value=!0
    },
    G=w=>{
      var h,
      i;N.value=w.slug,
      q.value=((i=(h=w.translation)==null?void 0:h.title)==null?void 0:i.ar)||w.title||w.slug,
      z.value=!0
    },
    M=async()=>{
      if(N.value){
        c.value=!0;try{
          await b.deleteAdvantage(N.value),
          z.value=!1,
          N.value="",
          q.value="",
          await a()
        }catch(w){
          console.error(w)
        }finally{
          c.value=!1
        }
      }
    };return ke(()=>{
      a()
    }),
    (w,
    h)=>(u(),
    g("section",
    Ba,
    [n(" Breadcrumb & Header matching Managers Page structure "),
    f(be,
    {
      title:"advantages",
      "breadcrumb-parent":"home",
      "breadcrumb-current":"advantages",
      breadcrumbs:s,
      "btn-label":"add-advantage",
      onBtnClick:F
    }),
    n(" Main Table Wrapper matching Managers (Admin) structure "),
    e("div",
    La,
    [e("div",
    Ua,
    [n(" Toolbar: count + search "),
    f(Ae,
    {
      modelValue:x.value,
      "onUpdate:modelValue":h[0]||(h[0]=i=>x.value=i),
      "search-placeholder":"search-advantage",
      "total-count":k.value,
      "count-label":"advantages",
      onSearch:y
    },
    null,
    8,
    ["modelValue",
    "total-count"]),
    n(" Loading Skeleton "),
    t.value?(u(),
    X(Ee,
    {
      key:0,
      headers:_.value,
      "row-count":7
    },
    null,
    8,
    ["headers"])):(u(),
    g(H,
    {
      key:1
    },
    [n(" Data Table Server "),
    f(l(Te),
    {
      "items-per-page":E.value.itemsPerPage,
      "onUpdate:itemsPerPage":h[2]||(h[2]=i=>E.value.itemsPerPage=i),
      page:E.value.page,
      "onUpdate:page":h[3]||(h[3]=i=>E.value.page=i),
      hover:"",
      items:$.value,
      "items-length":k.value,
      headers:_.value,
      class:"advantages-data-table rounded-0",
      "onUpdate:options":h[4]||(h[4]=i=>E.value=i)
    },
    {
      "no-data":B(()=>[e("div",
      za,
      [e("span",
      Na,
      [f($e,
      {
        icon:"mdi-star-outline",
        size:"24"
      })]),
      e("p",
      qa,
      o(l(v)("no_data_available",
      "لا يوجد بيانات")),
      1),
      e("p",
      Fa,
      o(l(v)("table_empty_hint",
      "جرّب تعديل البحث أو أضف عنصرًا جديدًا")),
      1)])]),
      "item.slug":B(({
        item:i
      })=>[e("span",
      {
        class:"advantages-table__slug",
        title:i.raw.slug
      },
      o(i.raw.slug),
      9,
      Ra)]),
      "item.title":B(({
        item:i
      })=>{
        var V,
        R,
        j,
        C,
        Y,
        J,
        Z,
        ee,
        ue,
        pe;return[e("div",
        Ha,
        [e("div",
        Oa,
        [f(I,
        {
          icon:i.raw.icon,
          size:20
        },
        null,
        8,
        ["icon"])]),
        e("div",
        ja,
        [e("span",
        {
          class:"advantages-table__title-ar",
          title:((R=(V=i.raw.translation)==null?void 0:V.title)==null?void 0:R.ar)||i.raw.title
        },
        o(((C=(j=i.raw.translation)==null?void 0:j.title)==null?void 0:C.ar)||i.raw.title||"-"),
        9,
        Ka),
        (J=(Y=i.raw.translation)==null?void 0:Y.title)!=null&&J.en?(u(),
        g("span",
        {
          key:0,
          class:"advantages-table__title-en",
          title:(ee=(Z=i.raw.translation)==null?void 0:Z.title)==null?void 0:ee.en
        },
        o((pe=(ue=i.raw.translation)==null?void 0:ue.title)==null?void 0:pe.en),
        9,
        Wa)):n("v-if",
        !0)])])]
      }),
      "item.description":B(({
        item:i
      })=>{
        var V,
        R,
        j,
        C,
        Y,
        J;return[e("div",
        Qa,
        [e("span",
        {
          class:"advantages-table__desc",
          title:((R=(V=i.raw.translation)==null?void 0:V.description)==null?void 0:R.ar)||i.raw.description
        },
        [ce(o(((C=(j=i.raw.translation)==null?void 0:j.description)==null?void 0:C.ar)||i.raw.description||"-")+" ",
        1),
        (J=(Y=i.raw.translation)==null?void 0:Y.description)!=null&&J.ar||i.raw.description?(u(),
        X(ve,
        {
          key:0,
          activator:"parent",
          location:"top",
          "max-width":"450"
        },
        {
          default:B(()=>{
            var Z,
            ee;return[ce(o(((ee=(Z=i.raw.translation)==null?void 0:Z.description)==null?void 0:ee.ar)||i.raw.description),
            1)]
          }),
          _:2
        },
        1024)):n("v-if",
        !0)],
        8,
        Ga)])]
      }),
      "item.created_at":B(({
        item:i
      })=>[e("span",
      Xa,
      o(m(i.raw.created_at)),
      1)]),
      "item.actions":B(({
        item:i
      })=>[f(Ce,
      {
        "show-view":"",
        "show-edit":"",
        "show-delete":"",
        "onClick:view":V=>D(i.raw),
        "onClick:edit":V=>O(i.raw),
        "onClick:delete":V=>G(i.raw)
      },
      null,
      8,
      ["onClick:view",
      "onClick:edit",
      "onClick:delete"])]),
      bottom:B(()=>[f(De,
      {
        page:E.value.page,
        "onUpdate:page":h[1]||(h[1]=i=>E.value.page=i),
        "items-per-page":E.value.itemsPerPage,
        "total-items":k.value,
        "total-pages":p.value,
        loading:r.value,
        onChange:d
      },
      null,
      8,
      ["page",
      "items-per-page",
      "total-items",
      "total-pages",
      "loading"])]),
      _:1
    },
    8,
    ["items-per-page",
    "page",
    "items",
    "items-length",
    "headers"])],
    2112))])]),
    n(" Modals "),
    f(ra,
    {
      "is-dialog-visible":T.value,
      "onUpdate:isDialogVisible":h[5]||(h[5]=i=>T.value=i),
      "advantage-data":P.value,
      onSuccess:a
    },
    null,
    8,
    ["is-dialog-visible",
    "advantage-data"]),
    f(Ma,
    {
      "is-dialog-visible":U.value,
      "onUpdate:isDialogVisible":h[6]||(h[6]=i=>U.value=i),
      "advantage-data":P.value
    },
    null,
    8,
    ["is-dialog-visible",
    "advantage-data"]),
    n(" Delete Confirmation Dialog "),
    f(Ve,
    {
      "is-dialog-visible":z.value,
      "onUpdate:isDialogVisible":h[7]||(h[7]=i=>z.value=i),
      "manager-name":q.value,
      "is-loading":c.value,
      onConfirm:M
    },
    null,
    8,
    ["is-dialog-visible",
    "manager-name",
    "is-loading"])]))
  }
});const hs=se(Ya,[["__file","/home/runner/work/1/s/src/modules/websiteAdvantages/pages/list/index.vue"]]);export{
  hs as default
};
