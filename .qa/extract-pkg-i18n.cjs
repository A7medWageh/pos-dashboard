const fs = require('fs');
const s = fs.readFileSync('.qa/js/index-87b322fb.js', 'utf8');
const keys = ['slug','order','title_ar','title_en','description_ar','description_en','price','period','month','year','add_discount','is_package_active','is_recommanded','is_business_package','is_premium','package_items','add_item','item','feature_slug','select_feature','enter_title_ar','enter_title_en','enter_description_ar','enter_description_en','englishRequired','all_statuses','all_periods','search_in_packages','reset','not_active','free','business','premium','basic','recommended','reorder_packages','add_package','remove','SAR','limit','price_after_discount','packages_reordered_successfully','reorder_packages_title','reorder_packages_subtitle','no_packages_to_reorder','save_order','drag_to_reorder','move_up','move_down','package_details','no_features_available','title','status','actions','no_data_available','table_empty_hint','confirm','save','cancel','close','edit_package','package','type','price_before_discount','features','is_active','inactive','active','business_description','business_description_ar','business_description_en','item_title_ar','item_title_en','add','edit','delete','view'];
for (const k of keys) {
  const re = new RegExp(k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ':\\(\\(\\)=>\\{const e=l=>\\{const\\{normalize:t\\}=l;return t\\(\\["([^"]*)"\\]\\)\\};return e\\.source="([^"]*)",e\\}\\)\\(\\)');
  const m = re.exec(s);
  console.log(k, '=', m ? m[2] : 'NOT FOUND');
}
