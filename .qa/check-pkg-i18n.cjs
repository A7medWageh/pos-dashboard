const fs = require('fs');
const src = fs.readFileSync('src/i18n/messages.ts', 'utf8');
const keys = ['slug','order','title_ar','title_en','description_ar','description_en','price','period','month','year','add_discount','is_package_active','is_recommand','is_recommanded','is_business_package','is_premium','package_items','add_item','item','feature_slug','select_feature','enter_title_ar','enter_title_en','enter_description_ar','enter_description_en','englishRequired','english_required','all_statuses','all_periods','search_in_packages','reset','not_active','free','business','premium','basic','recommended','reorder_packages','add_package','remove','SAR','limit','price_after_discount','packages_reordered_successfully','reorder_packages_title','reorder_packages_subtitle','no_packages_to_reorder','save_order','drag_to_reorder','move_up','move_down','package_details','no_features_available','title','status','actions','no_data_available','table_empty_hint','confirm','save','cancel','close','edit_package','package'];
for (const k of keys) {
  const i1 = src.indexOf('"' + k + '":');
  const i2 = src.indexOf("'" + k + "':");
  const i = i1 >= 0 ? i1 : i2;
  if (i < 0) { console.log(k, 'MISSING'); continue; }
  const rest = src.slice(i, i + 200);
  const m = rest.match(/:\s*("((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')/);
  console.log(k, '=', m ? (m[2] !== undefined ? m[2] : m[3]) : '?');
}
