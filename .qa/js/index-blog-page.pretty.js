import{
  d as De,
  C as $e,
  D as M,
  l as h,
  E as we,
  I as xe,
  o as p,
  b as ge,
  x as F,
  n as e,
  t,
  p as n,
  y as i,
  s as D,
  aw as Me,
  Q as pe,
  c as f,
  af as ze,
  ah as Ue,
  ai as Te,
  _ as ke,
  L as Ye,
  r as lt,
  v as Ne,
  F as be,
  a as Ke,
  ak as it,
  J as nt,
  k as rt,
  az as dt,
  aE as Fe,
  aD as qe,
  V as Re,
  aF as je
}from"./index-87b322fb.js";import{
  T as Oe
}from"./TablePagination-44cde2b3.js";import{
  C as He
}from"./ConfirmDeleteManagerDialog-f85a9397.js";import{
  n as ve
}from"./toast-eeae9b3d.js";import{
  a as T,
  p as Xe
}from"./parseApiValidationErrors-fecd6964.js";import{
  r as he,
  e as ct,
  a as Qe
}from"./validators-b14f90e1.js";import{
  V as Ze
}from"./VForm-4c39e3d1.js";import{
  a as _e
}from"./VTextField-0a25674a.js";import{
  V as Le
}from"./VDialog-d06e9945.js";import{
  b as ut
}from"./blogCategoriesStore-7d0b5571.js";import{
  b as et
}from"./blogsStore-169b9df4.js";import{
  V as _t
}from"./VSelect-5d63176b.js";import{
  V as Ge
}from"./VTextarea-cda6f7d5.js";import{
  d as gt
}from"./newLogo-d59a1fc9.js";import{
  V as We
}from"./VDataTableServer-bf515997.js";import"./form-55668c50.js";import"./VList-28c6a7e3.js";import"./createSimpleFunctional-44052aae.js";import"./VAvatar-cdc35700.js";import"./VDivider-24bd21fc.js";import"./VCheckboxBtn-acc29163.js";import"./VSelectionControl-38cab5ae.js";import"./VChip-8bb2e18a.js";import"./filter-c67effdc.js";const Ae=x=>(Ue("data-v-64655740"),x=x(),Te(),x),pt=["dir"],vt={
  class:"ds-dialog__header"
},ht={
  class:"ds-dialog__title"
},bt=["aria-label","disabled"],mt=Ae(()=>e("svg",{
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
})],-1)),ft=[mt],yt={
  class:"ds-dialog__body"
},wt={
  class:"category-fields"
},Dt={
  class:"ds-field"
},$t={
  class:"ds-label"
},kt=Ae(()=>e("span",{
  class:"ds-required"
},"*",-1)),Vt={
  class:"ds-field"
},Ct={
  class:"ds-label"
},Bt=Ae(()=>e("span",{
  class:"ds-required"
},"*",-1)),St={
  class:"ds-dialog__footer"
},Et=["disabled"],xt=["disabled"],Ut={
  key:0
},Tt={
  key:1,
  class:"btn-loading"
},Lt=Ae(()=>e("span",{
  class:"ds-spinner"
},null,-1)),At=De({
  __name:"BlogCategoryAddEditDialog",
  props:{
    isDialogVisible:{
      type:Boolean,
      required:!0
    },
    categoryData:{
      type:[Object,
      null],
      required:!1,
      default:null
    }
  },
  emits:["update:isDialogVisible",
  "success"],
  setup(x,
  {
    emit:V
  }){
    const g=x,
    {
      t:o,
      locale:H
    }=$e(),
    G=M(()=>{
      var d;return!!((d=g.categoryData)!=null&&d.id)
    }),
    $=h(!1),
    z=h(),
    C=h({
      name:{
        ar:"",
        en:""
      }
    }),
    B=h({
      
    }),
    E=()=>{
      var d;C.value={
        name:{
          ar:"",
          en:""
        }
      },
      B.value={
        
      },
      (d=z.value)==null||d.resetValidation()
    },
    j=()=>{
      var y;const d=g.categoryData;if(!d){
        E();return
      }const m=(y=d.translation)==null?void 0:y.name;C.value={
        name:{
          ar:(m==null?void 0:m.ar)||(typeof d.name=="string"?d.name:"")||"",
          en:(m==null?void 0:m.en)||""
        }
      },
      B.value={
        
      }
    };we(()=>g.isDialogVisible,
    d=>{
      d?xe(()=>{
        j()
      }):xe(()=>{
        E()
      })
    },
    {
      immediate:!0
    }),
    we(()=>g.categoryData,
    ()=>{
      g.isDialogVisible&&j()
    });const W=()=>{
      V("update:isDialogVisible",
      !1)
    },
    Q=async()=>{
      var y,
      X,
      s,
      _,
      b,
      U,
      q,
      O,
      J,
      Y,
      K,
      R,
      Z,
      ae;B.value={
        
      };const{
        valid:d
      }=await((y=z.value)==null?void 0:y.validate())||{
        valid:!1
      };if(!d)return;$.value=!0;const m=new FormData;m.append("name[ar]",
      ((X=C.value.name.ar)==null?void 0:X.trim())||""),
      m.append("name[en]",
      ((s=C.value.name.en)==null?void 0:s.trim())||"");try{
        if(G.value&&((_=g.categoryData)!=null&&_.id)){
          m.append("_method",
          "patch");const P=await ze.post(`/blog-category/blog-categories/${g.categoryData.id}`,
          m);ve(((b=P.data)==null?void 0:b.message)||o("saved_successfully"),
          ((U=P.data)==null?void 0:U.status)??!0)
        }else{
          const P=await ze.post("/blog-category/blog-categories",
          m);ve(((q=P.data)==null?void 0:q.message)||o("saved_successfully"),
          ((O=P.data)==null?void 0:O.status)??!0)
        }V("success"),
        W()
      }catch(P){
        console.error("Error saving blog category",
        P),
        (Y=(J=P.response)==null?void 0:J.data)!=null&&Y.errors?B.value=Xe(P.response.data.errors):(R=(K=P.response)==null?void 0:K.data)!=null&&R.body&&(B.value=P.response.data.body),
        ve(((ae=(Z=P.response)==null?void 0:Z.data)==null?void 0:ae.message)||o("something_went_wrong"),
        !1)
      }finally{
        $.value=!1
      }
    };return(d,
    m)=>(p(),
    ge(Le,
    {
      "model-value":g.isDialogVisible,
      "max-width":"560",
      width:"100%",
      persistent:"",
      "onUpdate:modelValue":m[2]||(m[2]=y=>V("update:isDialogVisible",
      y))
    },
    {
      default:F(()=>[e("div",
      {
        class:"ds-dialog",
        dir:t(H)==="ar"?"rtl":"ltr"
      },
      [n(" Modal Header "),
      e("div",
      vt,
      [e("h3",
      ht,
      i(G.value?t(o)("edit_blog_category",
      "تعديل تصنيف المدونة"):t(o)("add_blog_category",
      "إضافة تصنيف جديد")),
      1),
      e("button",
      {
        type:"button",
        class:"ds-dialog__close",
        "aria-label":t(o)("close"),
        disabled:$.value,
        onClick:W
      },
      ft,
      8,
      bt)]),
      n(" Modal Body "),
      e("div",
      yt,
      [D(t(Ze),
      {
        ref_key:"refForm",
        ref:z,
        onSubmit:Me(Q,
        ["prevent"])
      },
      {
        default:F(()=>[e("div",
        wt,
        [n(" Row: Name Arabic & Name English "),
        e("div",
        Dt,
        [e("label",
        $t,
        [pe(i(t(o)("category_name_ar",
        "اسم التصنيف بالعربية"))+" ",
        1),
        kt]),
        D(_e,
        {
          modelValue:C.value.name.ar,
          "onUpdate:modelValue":m[0]||(m[0]=y=>C.value.name.ar=y),
          rules:[t(he)(C.value.name.ar,
          t(o))],
          "error-messages":t(T)(B.value,
          "name.ar"),
          placeholder:t(o)("enter_category_name_ar",
          "ادخل اسم التصنيف بالعربية"),
          variant:"outlined",
          density:"compact",
          "hide-details":"auto",
          dir:"rtl"
        },
        null,
        8,
        ["modelValue",
        "rules",
        "error-messages",
        "placeholder"])]),
        e("div",
        Vt,
        [e("label",
        Ct,
        [pe(i(t(o)("category_name_en",
        "اسم التصنيف بالإنجليزية"))+" ",
        1),
        Bt]),
        D(_e,
        {
          modelValue:C.value.name.en,
          "onUpdate:modelValue":m[1]||(m[1]=y=>C.value.name.en=y),
          rules:[t(he)(C.value.name.en,
          t(o))],
          "error-messages":t(T)(B.value,
          "name.en"),
          placeholder:t(o)("enter_category_name_en",
          "ادخل اسم التصنيف بالإنجليزية"),
          variant:"outlined",
          density:"compact",
          "hide-details":"auto",
          dir:"ltr"
        },
        null,
        8,
        ["modelValue",
        "rules",
        "error-messages",
        "placeholder"])])])]),
        _:1
      },
      8,
      ["onSubmit"])]),
      n(" Modal Footer "),
      e("div",
      St,
      [e("button",
      {
        type:"button",
        class:"ds-btn ds-btn--outline",
        disabled:$.value,
        onClick:W
      },
      i(t(o)("cancel",
      "إلغاء")),
      9,
      Et),
      e("button",
      {
        type:"button",
        class:"ds-btn ds-btn--primary",
        disabled:$.value,
        onClick:Q
      },
      [$.value?(p(),
      f("span",
      Tt,
      [Lt,
      pe(" "+i(t(o)("saving",
      "جاري الحفظ...")),
      1)])):(p(),
      f("span",
      Ut,
      i(G.value?t(o)("edit",
      "تعديل"):t(o)("save",
      "حفظ")),
      1))],
      8,
      xt)])],
      8,
      pt)]),
      _:1
    },
    8,
    ["model-value"]))
  }
});const Pt=ke(At,[["__scopeId","data-v-64655740"],["__file","/home/runner/work/1/s/src/modules/websiteBlogCategories/components/dialogs/BlogCategoryAddEditDialog.vue"]]),tt=x=>(Ue("data-v-84d9e8aa"),x=x(),Te(),x),It=["dir"],Mt={
  class:"ds-dialog__header"
},zt={
  class:"ds-dialog__title"
},Nt=["aria-label"],Ft=tt(()=>e("svg",{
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
})],-1)),qt=[Ft],Rt={
  class:"ds-dialog__body"
},jt={
  class:"ds-panel view-bio"
},Ot={
  class:"view-bio__info"
},Ht=tt(()=>e("div",{
  class:"view-bio__icon"
},[e("svg",{
  width:"20",
  height:"20",
  viewBox:"0 0 24 24",
  fill:"none",
  stroke:"currentColor",
  "stroke-width":"1.8",
  "stroke-linecap":"round",
  "stroke-linejoin":"round"
},[e("path",{
  d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
}),e("path",{
  d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
})])],-1)),Qt={
  class:"view-bio__texts"
},Gt={
  class:"view-bio__title"
},Wt={
  key:0,
  class:"view-bio__subtitle",
  dir:"ltr"
},Jt={
  class:"ds-pill ds-tabular"
},Yt={
  class:"ds-info-grid"
},Kt={
  class:"ds-info"
},Xt={
  class:"ds-info__label"
},Zt={
  class:"ds-info__value",
  dir:"rtl"
},ea={
  class:"ds-info"
},ta={
  class:"ds-info__label"
},aa={
  class:"ds-info__value",
  dir:"ltr"
},sa=De({
  __name:"BlogCategoryViewDialog",
  props:{
    isDialogVisible:{
      type:Boolean,
      required:!0
    },
    categoryData:{
      type:[Object,
      null],
      required:!1,
      default:null
    }
  },
  emits:["update:isDialogVisible"],
  setup(x,
  {
    emit:V
  }){
    const g=x,
    {
      t:o,
      locale:H
    }=$e(),
    G=()=>{
      V("update:isDialogVisible",
      !1)
    },
    $=M(()=>{
      var C,
      B,
      E,
      j;return((E=(B=(C=g.categoryData)==null?void 0:C.translation)==null?void 0:B.name)==null?void 0:E.ar)||(typeof((j=g.categoryData)==null?void 0:j.name)=="string"?g.categoryData.name:"")||"-"
    }),
    z=M(()=>{
      var C,
      B,
      E;return((E=(B=(C=g.categoryData)==null?void 0:C.translation)==null?void 0:B.name)==null?void 0:E.en)||""
    });return(C,
    B)=>(p(),
    ge(Le,
    {
      "model-value":g.isDialogVisible,
      "max-width":"480",
      width:"100%",
      "onUpdate:modelValue":B[0]||(B[0]=E=>V("update:isDialogVisible",
      E))
    },
    {
      default:F(()=>[C.categoryData?(p(),
      f("div",
      {
        key:0,
        class:"ds-dialog",
        dir:t(H)==="ar"?"rtl":"ltr"
      },
      [n(" Header "),
      e("div",
      Mt,
      [e("h3",
      zt,
      i(t(o)("category_details",
      "تفاصيل التصنيف")),
      1),
      e("button",
      {
        type:"button",
        class:"ds-dialog__close",
        "aria-label":t(o)("close"),
        onClick:G
      },
      qt,
      8,
      Nt)]),
      n(" Body "),
      e("div",
      Rt,
      [n(" Icon, name and ID "),
      e("div",
      jt,
      [e("div",
      Ot,
      [Ht,
      e("div",
      Qt,
      [e("span",
      Gt,
      i($.value),
      1),
      z.value?(p(),
      f("span",
      Wt,
      i(z.value),
      1)):n("v-if",
      !0)])]),
      n(" ID Chip "),
      e("div",
      Jt,
      " #"+i(C.categoryData.id),
      1)]),
      n(" Names "),
      e("div",
      Yt,
      [n(" Name AR "),
      e("div",
      Kt,
      [e("span",
      Xt,
      i(t(o)("category_name_ar",
      "اسم التصنيف بالعربية")),
      1),
      e("span",
      Zt,
      i($.value),
      1)]),
      n(" Name EN "),
      e("div",
      ea,
      [e("span",
      ta,
      i(t(o)("category_name_en",
      "اسم التصنيف بالإنجليزية")),
      1),
      e("span",
      aa,
      i(z.value||"-"),
      1)])])])],
      8,
      It)):n("v-if",
      !0)]),
      _:1
    },
    8,
    ["model-value"]))
  }
});const oa=ke(sa,[["__scopeId","data-v-84d9e8aa"],["__file","/home/runner/work/1/s/src/modules/websiteBlogCategories/components/dialogs/BlogCategoryViewDialog.vue"]]),re=x=>(Ue("data-v-3ee2d178"),x=x(),Te(),x),la=["dir"],ia={
  class:"ds-dialog__header"
},na={
  class:"ds-dialog__title"
},ra=["aria-label"],da=re(()=>e("svg",{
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
})],-1)),ca=[da],ua={
  class:"ds-dialog__body"
},_a={
  class:"ds-field"
},ga={
  class:"ds-label"
},pa={
  key:0,
  class:"upload-zone__preview"
},va=["src"],ha={
  class:"upload-zone__info"
},ba={
  class:"upload-zone__change"
},ma=re(()=>e("span",{
  class:"ds-upload__hint"
},"PNG, JPG حتى 2MB",-1)),fa=["title","onClick"],ya=re(()=>e("svg",{
  xmlns:"http://www.w3.org/2000/svg",
  width:"14",
  height:"14",
  viewBox:"0 0 14 14",
  fill:"none"
},[e("path",{
  d:"M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5",
  stroke:"currentColor",
  "stroke-width":"1.2",
  "stroke-linecap":"round",
  "stroke-linejoin":"round"
})],-1)),wa=[ya],Da={
  key:1,
  class:"upload-zone__placeholder"
},$a=re(()=>e("div",{
  class:"ds-upload__icon"
},[e("svg",{
  xmlns:"http://www.w3.org/2000/svg",
  width:"28",
  height:"28",
  viewBox:"0 0 24 24",
  fill:"none",
  stroke:"currentColor",
  "stroke-width":"1.5",
  "stroke-linecap":"round",
  "stroke-linejoin":"round"
},[e("rect",{
  x:"3",
  y:"3",
  width:"18",
  height:"18",
  rx:"3"
}),e("circle",{
  cx:"8.5",
  cy:"8.5",
  r:"1.5"
}),e("path",{
  d:"m21 15-5-5L5 21"
})])],-1)),ka={
  class:"ds-upload__hint"
},Va={
  key:0,
  class:"ds-error"
},Ca={
  class:"ds-row blog-row-3"
},Ba={
  class:"ds-field"
},Sa={
  class:"ds-label"
},Ea=re(()=>e("span",{
  class:"ds-required"
},"*",-1)),xa={
  key:0,
  class:"ds-error"
},Ua={
  class:"ds-field"
},Ta={
  class:"ds-label"
},La=re(()=>e("span",{
  class:"ds-required"
},"*",-1)),Aa={
  key:0,
  class:"ds-error"
},Pa={
  class:"ds-field"
},Ia={
  class:"ds-label"
},Ma=re(()=>e("span",{
  class:"ds-required"
},"*",-1)),za={
  key:0,
  class:"ds-error"
},Na={
  class:"ds-row"
},Fa={
  class:"ds-field"
},qa={
  class:"ds-label"
},Ra={
  key:0,
  class:"ds-error"
},ja={
  class:"ds-field"
},Oa={
  class:"ds-label"
},Ha={
  key:0,
  class:"ds-error"
},Qa={
  class:"ds-field"
},Ga={
  class:"ds-label"
},Wa=re(()=>e("span",{
  class:"ds-required"
},"*",-1)),Ja={
  class:"ds-editor",
  dir:"rtl"
},Ya={
  key:0,
  class:"ds-error"
},Ka={
  key:1,
  class:"ds-error"
},Xa={
  class:"ds-field"
},Za={
  class:"ds-label"
},es=re(()=>e("span",{
  class:"ds-required"
},"*",-1)),ts={
  class:"ds-editor",
  dir:"ltr"
},as={
  key:0,
  class:"ds-error"
},ss={
  key:1,
  class:"ds-error"
},os={
  class:"ds-row"
},ls={
  class:"ds-field"
},is={
  class:"ds-label"
},ns={
  key:0,
  class:"ds-error"
},rs={
  class:"ds-field"
},ds={
  class:"ds-label"
},cs={
  key:0,
  class:"ds-error"
},us={
  class:"blog-seo"
},_s={
  class:"blog-seo__header"
},gs={
  class:"ds-dialog__section-title"
},ps={
  class:"blog-seo__header"
},vs={
  class:"blog-seo__card-title"
},hs=["title","onClick"],bs=re(()=>e("svg",{
  width:"14",
  height:"14",
  viewBox:"0 0 14 14",
  fill:"none",
  stroke:"currentColor",
  "stroke-width":"1.4"
},[e("path",{
  d:"M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5",
  "stroke-linecap":"round",
  "stroke-linejoin":"round"
})],-1)),ms=[bs],fs={
  class:"ds-field"
},ys={
  class:"ds-label"
},ws={
  class:"ds-row mt-2"
},Ds={
  class:"ds-field"
},$s={
  class:"ds-label"
},ks={
  class:"ds-field"
},Vs={
  class:"ds-label"
},Cs={
  class:"ds-dialog__footer"
},Bs=["disabled"],Ss=["disabled"],Je=5,Es=De({
  __name:"BlogAddEditDialog",
  props:{
    isDialogVisible:{
      type:Boolean,
      required:!0
    },
    blogData:{
      type:[Object,
      null],
      required:!1,
      default:null
    }
  },
  emits:["update:isDialogVisible",
  "success"],
  setup(x,
  {
    emit:V
  }){
    const g=x,
    {
      t:o,
      locale:H
    }=$e(),
    G=et(),
    $=M(()=>{
      var v,
      l;return!!((v=g.blogData)!=null&&v.slug)||!!((l=g.blogData)!=null&&l.id)
    }),
    z=h(!1),
    C=h(),
    B=h(0),
    E=h(),
    j=h([]),
    W=h(!1),
    Q=async()=>{
      var v,
      l,
      w;W.value=!0;try{
        const u=await ze.get("/blog-category/blog-categories");j.value=((w=(l=(v=u.data)==null?void 0:v.body)==null?void 0:l.blog_category)==null?void 0:w.data)||[]
      }catch(u){
        console.error("Error fetching blog categories",
        u)
      }finally{
        W.value=!1
      }
    },
    d=h({
      category_id:"",
      title:{
        ar:"",
        en:""
      },
      short_description:{
        ar:"",
        en:""
      },
      description:{
        ar:"",
        en:""
      },
      content:{
        ar:"",
        en:""
      },
      search_engine_optimizations:[{
        name:"",
        content:{
          ar:"",
          en:""
        }
      }]
    }),
    m=h(null),
    y=h(null),
    X=Je*1024*1024,
    s=h({
      
    }),
    _=h({
      ar:"",
      en:""
    }),
    b=h({
      debug:"warn",
      placeholder:"Type your description...",
      readOnly:!1,
      theme:"snow"
    }),
    U=v=>{
      d.value.description.ar=v,
      _.value.ar&&(_.value.ar="")
    },
    q=v=>{
      d.value.description.en=v,
      _.value.en&&(_.value.en="")
    },
    O=v=>{
      var u;const l=v.target,
      w=(u=l.files)==null?void 0:u[0];if(w){
        if(w.size>X){
          ve(`${o("image_allowed_size")} ${Je} MB`,
          !1),
          l.value="";return
        }if(!w.type.startsWith("image/")){
          ve(H.value==="ar"?"يجب تحديد صورة من نوع png, jpg, gif, webp":"Please select an image of type png, jpg, gif, webp.",
          !1),
          l.value="";return
        }y.value&&y.value.startsWith("blob:")&&URL.revokeObjectURL(y.value),
        m.value=w,
        y.value=URL.createObjectURL(w)
      }
    },
    J=()=>{
      y.value&&y.value.startsWith("blob:")&&URL.revokeObjectURL(y.value),
      m.value=null,
      y.value=null,
      E.value&&(E.value.value="")
    },
    Y=()=>{
      d.value.search_engine_optimizations.push({
        name:"",
        content:{
          ar:"",
          en:""
        }
      })
    },
    K=v=>{
      d.value.search_engine_optimizations.splice(v,
      1),
      d.value.search_engine_optimizations.length===0&&Y()
    },
    R=v=>{
      var l,
      w,
      u,
      L,
      I;return!((l=v.name)!=null&&l.trim())&&!((u=(w=v.content)==null?void 0:w.ar)!=null&&u.trim())&&!((I=(L=v.content)==null?void 0:L.en)!=null&&I.trim())
    },
    Z=(v,
    l,
    w=!1)=>{
      const u=d.value.search_engine_optimizations,
      L=u.every(R);return R(v)&&!(L&&u[0]===v)?[]:w?[he(l,
      o),
      ct(l,
      o)]:[he(l,
      o)]
    },
    ae=()=>{
      d.value={
        category_id:"",
        title:{
          ar:"",
          en:""
        },
        short_description:{
          ar:"",
          en:""
        },
        description:{
          ar:"",
          en:""
        },
        content:{
          ar:"",
          en:""
        },
        search_engine_optimizations:[{
          name:"",
          content:{
            ar:"",
            en:""
          }
        }]
      },
      J(),
      _.value={
        ar:"",
        en:""
      },
      s.value={
        
      },
      B.value++
    },
    P=()=>{
      var I,
      N,
      se,
      de,
      ee,
      oe,
      le,
      ce,
      ue;const v=g.blogData;if(!v){
        ae();return
      }const l=v.translation||{
        
      },
      w=((I=v.category)==null?void 0:I.id)||v.category_id||"",
      u=v.search_engine_optimizations||[],
      L=u.length>0?u.map(A=>{
        var te,
        ie,
        Ce,
        Be,
        Se,
        Ee;return{
          id:A.id,
          name:A.name||"",
          content:{
            ar:((ie=(te=A.translation)==null?void 0:te.content)==null?void 0:ie.ar)||((Ce=A.content)==null?void 0:Ce.ar)||"",
            en:((Se=(Be=A.translation)==null?void 0:Be.content)==null?void 0:Se.en)||((Ee=A.content)==null?void 0:Ee.en)||""
          }
        }
      }):[{
        name:"",
        content:{
          ar:"",
          en:""
        }
      }];d.value={
        category_id:w,
        title:{
          ar:((N=l.title)==null?void 0:N.ar)||v.title||"",
          en:((se=l.title)==null?void 0:se.en)||""
        },
        short_description:{
          ar:((de=l.short_description)==null?void 0:de.ar)||v.short_description||"",
          en:((ee=l.short_description)==null?void 0:ee.en)||""
        },
        description:{
          ar:((oe=l.description)==null?void 0:oe.ar)||v.description||"",
          en:((le=l.description)==null?void 0:le.en)||""
        },
        content:{
          ar:((ce=l.content)==null?void 0:ce.ar)||v.content||"",
          en:((ue=l.content)==null?void 0:ue.en)||""
        },
        search_engine_optimizations:L
      },
      m.value=null,
      y.value=v.image||null,
      _.value={
        ar:"",
        en:""
      },
      s.value={
        
      },
      B.value++
    };we(()=>g.isDialogVisible,
    v=>{
      v?(j.value.length||Q(),
      xe(()=>{
        P()
      })):xe(()=>{
        ae()
      })
    },
    {
      immediate:!0
    }),
    we(()=>g.blogData,
    ()=>{
      g.isDialogVisible&&P()
    });const me=()=>{
      V("update:isDialogVisible",
      !1)
    },
    Pe=()=>{
      const v=Qe(d.value.description.ar,
      o),
      l=Qe(d.value.description.en,
      o);return _.value={
        ar:v===!0?"":String(v),
        en:l===!0?"":String(l)
      },
      !_.value.ar&&!_.value.en
    },
    Ve=(v=!1)=>{
      const l=new FormData;return v&&l.append("_method",
      "patch"),
      m.value&&l.append("image",
      m.value),
      l.append("category_id",
      String(d.value.category_id)),
      l.append("title[ar]",
      d.value.title.ar),
      l.append("title[en]",
      d.value.title.en),
      l.append("short_description[ar]",
      d.value.short_description.ar||""),
      l.append("short_description[en]",
      d.value.short_description.en||""),
      l.append("description[ar]",
      d.value.description.ar),
      l.append("description[en]",
      d.value.description.en),
      l.append("content[ar]",
      d.value.content.ar||""),
      l.append("content[en]",
      d.value.content.en||""),
      d.value.search_engine_optimizations.forEach((w,
      u)=>{
        (w.name||w.content.ar||w.content.en)&&(l.append(`search_engine_optimizations[${u}][name]`,
        w.name||""),
        l.append(`search_engine_optimizations[${u}][content][ar]`,
        w.content.ar||""),
        l.append(`search_engine_optimizations[${u}][content][en]`,
        w.content.en||""))
      }),
      l
    },
    Ie=async()=>{
      var l,
      w,
      u,
      L,
      I,
      N,
      se,
      de,
      ee,
      oe,
      le,
      ce,
      ue;if(!Pe())return;const v=await((l=C.value)==null?void 0:l.validate());if(v!=null&&v.valid){
        z.value=!0,
        s.value={
          
        };try{
          if($.value&&((w=g.blogData)!=null&&w.slug||(u=g.blogData)!=null&&u.id)){
            const A=g.blogData.slug||g.blogData.id,
            te=await G.updateBlog(String(A),
            Ve(!0));ve(((L=te.data)==null?void 0:L.message)||o("saved_successfully",
            "تم الحفظ بنجاح"),
            ((I=te.data)==null?void 0:I.status)??!0)
          }else{
            const A=await G.createBlog(Ve(!1));ve(((N=A.data)==null?void 0:N.message)||o("added_successfully",
            "تمت الإضافة بنجاح"),
            ((se=A.data)==null?void 0:se.status)??!0)
          }V("success"),
          me()
        }catch(A){
          console.error("Submit blog error",
          A),
          (ee=(de=A.response)==null?void 0:de.data)!=null&&ee.errors?s.value=Xe(A.response.data.errors):(le=(oe=A.response)==null?void 0:oe.data)!=null&&le.body&&(s.value=A.response.data.body),
          ve(((ue=(ce=A.response)==null?void 0:ce.data)==null?void 0:ue.message)||o("something_went_wrong",
          "حدث خطأ ما"),
          !1)
        }finally{
          z.value=!1
        }
      }
    };return Ye(()=>{
      Q()
    }),
    (v,
    l)=>{
      const w=lt("QuillEditor");return p(),
      ge(Le,
      {
        "model-value":g.isDialogVisible,
        width:"784",
        persistent:"",
        "scroll-strategy":"none",
        "onUpdate:modelValue":l[12]||(l[12]=u=>V("update:isDialogVisible",
        u))
      },
      {
        default:F(()=>[e("div",
        {
          class:"ds-dialog",
          dir:t(H)==="ar"?"rtl":"ltr"
        },
        [e("div",
        ia,
        [e("h3",
        na,
        i($.value?t(o)("edit_blog",
        "تعديل مقال"):t(o)("add_blog",
        "مقال جديد")),
        1),
        n(" Close X Button "),
        e("button",
        {
          type:"button",
          class:"ds-dialog__close",
          "aria-label":t(o)("close"),
          onClick:me
        },
        ca,
        8,
        ra)]),
        D(t(Ze),
        {
          ref_key:"refForm",
          ref:C,
          class:"ds-dialog__form",
          onSubmit:Me(Ie,
          ["prevent"])
        },
        {
          default:F(()=>[e("div",
          ua,
          [e("div",
          _a,
          [e("label",
          ga,
          i(t(o)("blog_image",
          "صورة المقال")),
          1),
          e("div",
          {
            class:Ne(["ds-upload upload-zone",
            {
              "has-image":!!y.value
            }]),
            onClick:l[0]||(l[0]=u=>{
              var L;return(L=E.value)==null?void 0:L.click()
            })
          },
          [e("input",
          {
            ref_key:"fileInput",
            ref:E,
            type:"file",
            accept:"image/png, image/jpeg, image/jpg, image/webp, image/gif",
            class:"d-none",
            onChange:O
          },
          null,
          544),
          y.value?(p(),
          f("div",
          pa,
          [e("img",
          {
            src:y.value,
            alt:"preview",
            class:"upload-zone__thumb"
          },
          null,
          8,
          va),
          e("div",
          ha,
          [e("span",
          ba,
          i(t(o)("click_to_change_image",
          "اضغط لتغيير الصورة")),
          1),
          ma]),
          e("button",
          {
            type:"button",
            class:"upload-zone__remove",
            title:t(o)("remove",
            "حذف"),
            onClick:Me(J,
            ["stop"])
          },
          wa,
          8,
          fa)])):(p(),
          f("div",
          Da,
          [$a,
          e("p",
          ka,
          i(t(o)("upload_photo_click",
          "اضغط لرفع صورة — PNG, JPG حتى 2MB")),
          1)]))],
          2),
          t(T)(s.value,
          "image")?(p(),
          f("span",
          Va,
          i(t(T)(s.value,
          "image")),
          1)):n("v-if",
          !0)]),
          e("div",
          Ca,
          [n(" Title Ar "),
          e("div",
          Ba,
          [e("label",
          Sa,
          [pe(i(t(o)("title_ar",
          "العنوان (عربي)"))+" ",
          1),
          Ea]),
          D(_e,
          {
            modelValue:d.value.title.ar,
            "onUpdate:modelValue":l[1]||(l[1]=u=>d.value.title.ar=u),
            density:"compact",
            variant:"outlined",
            "hide-details":"auto",
            dir:"rtl",
            placeholder:t(o)("enter_title",
            "ادخل العنوان"),
            rules:[t(he)(d.value.title.ar,
            t(o))]
          },
          null,
          8,
          ["modelValue",
          "placeholder",
          "rules"]),
          t(T)(s.value,
          "title.ar",
          "title")?(p(),
          f("span",
          xa,
          i(t(T)(s.value,
          "title.ar",
          "title")),
          1)):n("v-if",
          !0)]),
          n(" Title En "),
          e("div",
          Ua,
          [e("label",
          Ta,
          [pe(i(t(o)("title_en",
          "Title (English)"))+" ",
          1),
          La]),
          D(_e,
          {
            modelValue:d.value.title.en,
            "onUpdate:modelValue":l[2]||(l[2]=u=>d.value.title.en=u),
            density:"compact",
            variant:"outlined",
            "hide-details":"auto",
            dir:"ltr",
            placeholder:t(o)("enter_title",
            "ادخل العنوان"),
            rules:[t(he)(d.value.title.en,
            t(o))]
          },
          null,
          8,
          ["modelValue",
          "placeholder",
          "rules"]),
          t(T)(s.value,
          "title.en",
          "title")?(p(),
          f("span",
          Aa,
          i(t(T)(s.value,
          "title.en",
          "title")),
          1)):n("v-if",
          !0)]),
          n(" Category Select "),
          e("div",
          Pa,
          [e("label",
          Ia,
          [pe(i(t(o)("category",
          "التصنيف"))+" ",
          1),
          Ma]),
          D(_t,
          {
            modelValue:d.value.category_id,
            "onUpdate:modelValue":l[3]||(l[3]=u=>d.value.category_id=u),
            items:j.value,
            "item-title":"name",
            "item-value":"id",
            density:"compact",
            variant:"outlined",
            "hide-details":"auto",
            placeholder:t(o)("select_category",
            "اختر التصنيف"),
            rules:[t(he)(d.value.category_id,
            t(o))],
            loading:W.value,
            "menu-props":{
              location:"bottom",
              offset:4
            }
          },
          null,
          8,
          ["modelValue",
          "items",
          "placeholder",
          "rules",
          "loading"]),
          t(T)(s.value,
          "category_id")?(p(),
          f("span",
          za,
          i(t(T)(s.value,
          "category_id")),
          1)):n("v-if",
          !0)])]),
          n(" Row 2: وصف مختصر (عربي) + Short desc (English) "),
          e("div",
          Na,
          [e("div",
          Fa,
          [e("label",
          qa,
          i(t(o)("short_description_ar",
          "وصف مختصر (عربي)")),
          1),
          D(_e,
          {
            modelValue:d.value.short_description.ar,
            "onUpdate:modelValue":l[4]||(l[4]=u=>d.value.short_description.ar=u),
            density:"compact",
            variant:"outlined",
            "hide-details":"auto",
            dir:"rtl",
            placeholder:t(o)("enter_short_description",
            "ادخل الوصف")
          },
          null,
          8,
          ["modelValue",
          "placeholder"]),
          t(T)(s.value,
          "short_description.ar",
          "short_description")?(p(),
          f("span",
          Ra,
          i(t(T)(s.value,
          "short_description.ar",
          "short_description")),
          1)):n("v-if",
          !0)]),
          e("div",
          ja,
          [e("label",
          Oa,
          i(t(o)("short_description_en",
          "Short desc (English)")),
          1),
          D(_e,
          {
            modelValue:d.value.short_description.en,
            "onUpdate:modelValue":l[5]||(l[5]=u=>d.value.short_description.en=u),
            density:"compact",
            variant:"outlined",
            "hide-details":"auto",
            dir:"ltr",
            placeholder:t(o)("enter_short_description",
            "ادخل الوصف")
          },
          null,
          8,
          ["modelValue",
          "placeholder"]),
          t(T)(s.value,
          "short_description.en",
          "short_description")?(p(),
          f("span",
          Ha,
          i(t(T)(s.value,
          "short_description.en",
          "short_description")),
          1)):n("v-if",
          !0)])]),
          n(" Row 3: الوصف (عربي) - QuillEditor "),
          e("div",
          Qa,
          [e("label",
          Ga,
          [pe(i(t(o)("description_ar",
          "الوصف (عربي)"))+" ",
          1),
          Wa]),
          e("div",
          Ja,
          [(p(),
          ge(w,
          {
            key:`desc-ar-${B.value}`,
            content:d.value.description.ar,
            "onUpdate:content":[l[6]||(l[6]=u=>d.value.description.ar=u),
            l[7]||(l[7]=u=>U(u))],
            options:b.value,
            toolbar:"full",
            "content-type":"html",
            dir:"rtl"
          },
          null,
          8,
          ["content",
          "options"]))]),
          _.value.ar?(p(),
          f("span",
          Ya,
          i(_.value.ar),
          1)):n("v-if",
          !0),
          t(T)(s.value,
          "description.ar",
          "description")?(p(),
          f("span",
          Ka,
          i(t(T)(s.value,
          "description.ar",
          "description")),
          1)):n("v-if",
          !0)]),
          n(" Row 4: Description (English) - QuillEditor "),
          e("div",
          Xa,
          [e("label",
          Za,
          [pe(i(t(o)("description_en",
          "Description (English)"))+" ",
          1),
          es]),
          e("div",
          ts,
          [(p(),
          ge(w,
          {
            key:`desc-en-${B.value}`,
            content:d.value.description.en,
            "onUpdate:content":[l[8]||(l[8]=u=>d.value.description.en=u),
            l[9]||(l[9]=u=>q(u))],
            options:b.value,
            toolbar:"full",
            "content-type":"html",
            dir:"ltr"
          },
          null,
          8,
          ["content",
          "options"]))]),
          _.value.en?(p(),
          f("span",
          as,
          i(_.value.en),
          1)):n("v-if",
          !0),
          t(T)(s.value,
          "description.en",
          "description")?(p(),
          f("span",
          ss,
          i(t(T)(s.value,
          "description.en",
          "description")),
          1)):n("v-if",
          !0)]),
          n(" Row 5: المحتوى (عربي) + Content (English) "),
          e("div",
          os,
          [e("div",
          ls,
          [e("label",
          is,
          i(t(o)("area_content_ar",
          "المحتوى (عربي)")),
          1),
          D(Ge,
          {
            modelValue:d.value.content.ar,
            "onUpdate:modelValue":l[10]||(l[10]=u=>d.value.content.ar=u),
            rows:"3",
            density:"compact",
            variant:"outlined",
            "hide-details":"auto",
            dir:"rtl",
            placeholder:t(o)("enter_content",
            "ادخل المحتوي")
          },
          null,
          8,
          ["modelValue",
          "placeholder"]),
          t(T)(s.value,
          "content.ar",
          "content")?(p(),
          f("span",
          ns,
          i(t(T)(s.value,
          "content.ar",
          "content")),
          1)):n("v-if",
          !0)]),
          e("div",
          rs,
          [e("label",
          ds,
          i(t(o)("area_content_en",
          "Content (English)")),
          1),
          D(Ge,
          {
            modelValue:d.value.content.en,
            "onUpdate:modelValue":l[11]||(l[11]=u=>d.value.content.en=u),
            rows:"3",
            density:"compact",
            variant:"outlined",
            "hide-details":"auto",
            dir:"ltr",
            placeholder:t(o)("enter_content",
            "ادخل المحتوي")
          },
          null,
          8,
          ["modelValue",
          "placeholder"]),
          t(T)(s.value,
          "content.en",
          "content")?(p(),
          f("span",
          cs,
          i(t(T)(s.value,
          "content.en",
          "content")),
          1)):n("v-if",
          !0)])]),
          e("div",
          us,
          [e("div",
          _s,
          [e("span",
          gs,
          i(t(o)("meta_elements",
          "عناصر الميتا")),
          1),
          e("button",
          {
            type:"button",
            class:"ds-btn ds-btn--ghost ds-btn--sm blog-seo__add",
            onClick:Y
          },
          " + "+i(t(o)("add_item",
          "إضافة عنصر")),
          1)]),
          (p(!0),
          f(be,
          null,
          Ke(d.value.search_engine_optimizations,
          (u,
          L)=>(p(),
          f("div",
          {
            key:L,
            class:"ds-panel blog-seo__card"
          },
          [e("div",
          ps,
          [e("span",
          vs,
          i(t(o)("item",
          "عنصر"))+" "+i(L+1),
          1),
          e("button",
          {
            type:"button",
            class:"blog-seo__remove",
            title:t(o)("remove",
            "حذف"),
            onClick:I=>K(L)
          },
          ms,
          8,
          hs)]),
          n(" Name "),
          e("div",
          fs,
          [e("label",
          ys,
          i(t(o)("name",
          "الاسم")),
          1),
          D(_e,
          {
            modelValue:u.name,
            "onUpdate:modelValue":I=>u.name=I,
            rules:Z(u,
            u.name,
            !0),
            density:"compact",
            variant:"outlined",
            "hide-details":"auto",
            placeholder:t(o)("enter_name",
            "الاسم")
          },
          null,
          8,
          ["modelValue",
          "onUpdate:modelValue",
          "rules",
          "placeholder"])]),
          n(" Content Ar + En "),
          e("div",
          ws,
          [e("div",
          Ds,
          [e("label",
          $s,
          i(t(o)("area_content_ar",
          "المحتوى (عربي)")),
          1),
          D(_e,
          {
            modelValue:u.content.ar,
            "onUpdate:modelValue":I=>u.content.ar=I,
            rules:Z(u,
            u.content.ar),
            density:"compact",
            variant:"outlined",
            "hide-details":"auto",
            dir:"rtl",
            placeholder:t(o)("enter_content",
            "المحتوى (عربي)")
          },
          null,
          8,
          ["modelValue",
          "onUpdate:modelValue",
          "rules",
          "placeholder"])]),
          e("div",
          ks,
          [e("label",
          Vs,
          i(t(o)("area_content_en",
          "Content (English)")),
          1),
          D(_e,
          {
            modelValue:u.content.en,
            "onUpdate:modelValue":I=>u.content.en=I,
            rules:Z(u,
            u.content.en),
            density:"compact",
            variant:"outlined",
            "hide-details":"auto",
            dir:"ltr",
            placeholder:t(o)("enter_content",
            "Content (English)")
          },
          null,
          8,
          ["modelValue",
          "onUpdate:modelValue",
          "rules",
          "placeholder"])])])]))),
          128))])]),
          e("div",
          Cs,
          [e("button",
          {
            type:"button",
            class:"ds-btn ds-btn--outline",
            disabled:z.value,
            onClick:me
          },
          i(t(o)("cancel",
          "إلغاء")),
          9,
          Bs),
          e("button",
          {
            type:"submit",
            class:"ds-btn ds-btn--primary",
            disabled:z.value
          },
          [z.value?(p(),
          ge(it,
          {
            key:0,
            indeterminate:"",
            size:"16",
            width:"2",
            class:"me-1"
          })):n("v-if",
          !0),
          e("span",
          null,
          i($.value?t(o)("save",
          "حفظ"):t(o)("save",
          "حفظ")),
          1)],
          8,
          Ss)])]),
          _:1
        },
        8,
        ["onSubmit"])],
        8,
        la)]),
        _:1
      },
      8,
      ["model-value"])
    }
  }
});const xs=ke(Es,[["__scopeId","data-v-3ee2d178"],["__file","/home/runner/work/1/s/src/modules/websiteBlogs/components/dialogs/BlogAddEditDialog.vue"]]),Us=x=>(Ue("data-v-bfb0ca18"),x=x(),Te(),x),Ts=["dir"],Ls={
  class:"ds-dialog__header"
},As={
  class:"ds-dialog__title"
},Ps=["aria-label"],Is=Us(()=>e("svg",{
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
})],-1)),Ms=[Is],zs={
  class:"ds-dialog__body"
},Ns={
  class:"ds-panel view-bio"
},Fs={
  class:"view-bio__info"
},qs=["src"],Rs={
  class:"view-bio__texts"
},js={
  class:"view-bio__title"
},Os={
  key:0,
  class:"view-bio__subtitle",
  dir:"ltr"
},Hs={
  class:"ds-info-grid"
},Qs={
  class:"ds-info"
},Gs={
  class:"ds-info__label"
},Ws={
  class:"ds-info__value"
},Js={
  class:"ds-info"
},Ys={
  class:"ds-info__label"
},Ks={
  class:"ds-info__value view-link",
  dir:"ltr"
},Xs={
  class:"ds-info"
},Zs={
  class:"ds-info__label"
},eo={
  class:"ds-info__value"
},to={
  class:"ds-info"
},ao={
  class:"ds-info__label"
},so={
  class:"ds-info__value"
},oo={
  key:0,
  class:"ds-info ds-info--full"
},lo={
  class:"ds-info__label"
},io=["innerHTML"],no=["innerHTML"],ro={
  key:1,
  class:"ds-info ds-info--full"
},co={
  class:"ds-info__label"
},uo={
  key:0,
  class:"ds-info__value",
  dir:"rtl"
},_o={
  key:1,
  class:"ds-info__value",
  dir:"ltr"
},go={
  key:2,
  class:"ds-info ds-info--full"
},po={
  class:"ds-info__label"
},vo={
  class:"view-seo"
},ho={
  class:"view-seo__tag"
},bo={
  class:"view-seo__value"
},mo=De({
  __name:"BlogViewDialog",
  props:{
    isDialogVisible:{
      type:Boolean,
      required:!0
    },
    blogData:{
      type:[Object,
      null],
      required:!1,
      default:null
    }
  },
  emits:["update:isDialogVisible"],
  setup(x,
  {
    emit:V
  }){
    const g=x,
    {
      t:o,
      locale:H
    }=$e(),
    G=()=>{
      V("update:isDialogVisible",
      !1)
    },
    $=M(()=>{
      var s;return((s=g.blogData)==null?void 0:s.image)||gt
    }),
    z=M(()=>{
      var s,
      _,
      b,
      U;return((b=(_=(s=g.blogData)==null?void 0:s.translation)==null?void 0:_.title)==null?void 0:b.ar)||((U=g.blogData)==null?void 0:U.title)||"-"
    }),
    C=M(()=>{
      var s,
      _,
      b;return((b=(_=(s=g.blogData)==null?void 0:s.translation)==null?void 0:_.title)==null?void 0:b.en)||""
    }),
    B=M(()=>{
      var _;const s=(_=g.blogData)==null?void 0:_.category;return s?typeof s=="string"?s:s.name||s.title||"-":"-"
    }),
    E=M(()=>{
      var _;const s=(_=g.blogData)==null?void 0:_.slug;return s?s.startsWith("/")?s:`/${s}`:"-"
    }),
    j=M(()=>{
      var _;const s=(_=g.blogData)==null?void 0:_.created_at;if(!s)return"-";try{
        const b=new Date(s);if(isNaN(b.getTime()))return s;const U=b.getFullYear(),
        q=String(b.getMonth()+1).padStart(2,
        "0"),
        O=String(b.getDate()).padStart(2,
        "0");return`${U}-${q}-${O}`
      }catch{
        return s
      }
    }),
    W=M(()=>{
      var b,
      U,
      q,
      O,
      J,
      Y,
      K,
      R,
      Z,
      ae,
      P;const s=(b=g.blogData)==null?void 0:b.translation;return(H.value==="ar"?((U=s==null?void 0:s.short_description)==null?void 0:U.ar)||((q=s==null?void 0:s.short_description)==null?void 0:q.en)||((J=(O=g.blogData)==null?void 0:O.short_description)==null?void 0:J.ar)||((Y=g.blogData)==null?void 0:Y.short_description):((K=s==null?void 0:s.short_description)==null?void 0:K.en)||((R=s==null?void 0:s.short_description)==null?void 0:R.ar)||((ae=(Z=g.blogData)==null?void 0:Z.short_description)==null?void 0:ae.en)||((P=g.blogData)==null?void 0:P.short_description))||"-"
    }),
    Q=M(()=>{
      var s,
      _,
      b,
      U;return((b=(_=(s=g.blogData)==null?void 0:s.translation)==null?void 0:_.description)==null?void 0:b.ar)||((U=g.blogData)==null?void 0:U.description)||""
    }),
    d=M(()=>{
      var s,
      _,
      b;return((b=(_=(s=g.blogData)==null?void 0:s.translation)==null?void 0:_.description)==null?void 0:b.en)||""
    }),
    m=M(()=>{
      var s,
      _,
      b,
      U;return((b=(_=(s=g.blogData)==null?void 0:s.translation)==null?void 0:_.content)==null?void 0:b.ar)||((U=g.blogData)==null?void 0:U.content)||""
    }),
    y=M(()=>{
      var s,
      _,
      b;return((b=(_=(s=g.blogData)==null?void 0:s.translation)==null?void 0:_.content)==null?void 0:b.en)||""
    }),
    X=M(()=>{
      var s;return((s=g.blogData)==null?void 0:s.search_engine_optimizations)||[]
    });return(s,
    _)=>(p(),
    ge(Le,
    {
      "model-value":g.isDialogVisible,
      "max-width":"480",
      width:"100%",
      "onUpdate:modelValue":_[0]||(_[0]=b=>V("update:isDialogVisible",
      b))
    },
    {
      default:F(()=>[s.blogData?(p(),
      f("div",
      {
        key:0,
        class:"ds-dialog",
        dir:t(H)==="ar"?"rtl":"ltr"
      },
      [e("div",
      Ls,
      [e("h3",
      As,
      i(t(o)("blog_details",
      "تفاصيل المقال")),
      1),
      e("button",
      {
        type:"button",
        class:"ds-dialog__close",
        "aria-label":t(o)("close"),
        onClick:G
      },
      Ms,
      8,
      Ps)]),
      n(" Body "),
      e("div",
      zs,
      [n(" Top Bio Row (Image + Titles) "),
      e("div",
      Ns,
      [e("div",
      Fs,
      [e("img",
      {
        src:$.value,
        alt:"blog-thumb",
        class:"view-bio__avatar"
      },
      null,
      8,
      qs),
      e("div",
      Rs,
      [e("span",
      js,
      i(z.value),
      1),
      C.value?(p(),
      f("span",
      Os,
      i(C.value),
      1)):n("v-if",
      !0)])])]),
      n(" Details "),
      e("div",
      Hs,
      [n(" Category "),
      e("div",
      Qs,
      [e("span",
      Gs,
      i(t(o)("category",
      "التصنيف")),
      1),
      e("span",
      Ws,
      i(B.value),
      1)]),
      n(" Link (Slug) "),
      e("div",
      Js,
      [e("span",
      Ys,
      i(t(o)("link",
      "الرابط")),
      1),
      e("span",
      Ks,
      i(E.value),
      1)]),
      n(" Created At "),
      e("div",
      Xs,
      [e("span",
      Zs,
      i(t(o)("created_at",
      "تاريخ الإنشاء")),
      1),
      e("span",
      eo,
      i(j.value),
      1)]),
      n(" Short Description "),
      e("div",
      to,
      [e("span",
      ao,
      i(t(o)("short_description",
      "الوصف المختصر")),
      1),
      e("span",
      so,
      i(W.value),
      1)])]),
      n(" Description HTML if available "),
      Q.value||d.value?(p(),
      f("div",
      oo,
      [e("span",
      lo,
      i(t(o)("description",
      "الوصف")),
      1),
      Q.value?(p(),
      f("div",
      {
        key:0,
        class:"ds-info__value view-html",
        dir:"rtl",
        innerHTML:Q.value
      },
      null,
      8,
      io)):n("v-if",
      !0),
      d.value?(p(),
      f("div",
      {
        key:1,
        class:"ds-info__value view-html",
        dir:"ltr",
        innerHTML:d.value
      },
      null,
      8,
      no)):n("v-if",
      !0)])):n("v-if",
      !0),
      n(" Content if available "),
      m.value||y.value?(p(),
      f("div",
      ro,
      [e("span",
      co,
      i(t(o)("content",
      "المحتوى")),
      1),
      m.value?(p(),
      f("p",
      uo,
      i(m.value),
      1)):n("v-if",
      !0),
      y.value?(p(),
      f("p",
      _o,
      i(y.value),
      1)):n("v-if",
      !0)])):n("v-if",
      !0),
      n(" Meta Elements (SEO) if available "),
      X.value&&X.value.length?(p(),
      f("div",
      go,
      [e("span",
      po,
      i(t(o)("meta_elements",
      "عناصر Meta")),
      1),
      e("div",
      vo,
      [(p(!0),
      f(be,
      null,
      Ke(X.value,
      (b,
      U)=>{
        var q,
        O,
        J,
        Y;return p(),
        f("div",
        {
          key:U,
          class:"view-seo__item"
        },
        [e("span",
        ho,
        i(b.name),
        1),
        e("span",
        bo,
        i(((q=b.content)==null?void 0:q.ar)||((J=(O=b.translation)==null?void 0:O.content)==null?void 0:J.ar)||((Y=b.content)==null?void 0:Y.en)||b.content||"-"),
        1)])
      }),
      128))])])):n("v-if",
      !0)])],
      8,
      Ts)):n("v-if",
      !0)]),
      _:1
    },
    8,
    ["model-value"]))
  }
});const fo=ke(mo,[["__scopeId","data-v-bfb0ca18"],["__file","/home/runner/work/1/s/src/modules/websiteBlogs/components/dialogs/BlogViewDialog.vue"]]),yo={
  class:"blogs-page"
},wo={
  class:"blogs-table-wrapper"
},Do={
  class:"blogs-table-card"
},$o={
  class:"apps-tabs-bar"
},ko={
  class:"apps-tabs-track"
},Vo={
  class:"apps-tab-btn__text"
},Co={
  key:0,
  class:"apps-tab-btn__badge"
},Bo={
  class:"apps-tab-btn__text"
},So={
  key:0,
  class:"apps-tab-btn__badge"
},Eo={
  class:"ds-empty"
},xo={
  class:"ds-empty__icon"
},Uo={
  class:"ds-empty__title"
},To={
  class:"ds-empty__hint"
},Lo={
  class:"blogs-table__image-box"
},Ao=["src"],Po={
  key:1,
  class:"blogs-table__thumb-placeholder"
},Io=e("svg",{
  width:"18",
  height:"18",
  viewBox:"0 0 24 24",
  fill:"none",
  stroke:"currentColor",
  "stroke-width":"1.5",
  xmlns:"http://www.w3.org/2000/svg"
},[e("rect",{
  x:"3",
  y:"3",
  width:"18",
  height:"18",
  rx:"3"
}),e("circle",{
  cx:"8.5",
  cy:"8.5",
  r:"1.5"
}),e("path",{
  d:"M21 15l-5-5L5 21"
})],-1),Mo=[Io],zo=["title"],No={
  class:"blogs-table__title-cell"
},Fo=["title"],qo=["title"],Ro={
  class:"blogs-table__date"
},jo={
  class:"ds-empty"
},Oo={
  class:"ds-empty__icon"
},Ho={
  class:"ds-empty__title"
},Qo={
  class:"ds-empty__hint"
},Go={
  class:"blogs-table__id-tag"
},Wo={
  class:"blogs-table__title-cell"
},Jo=["title"],Yo=["title"],Ko=De({
  __name:"index",
  setup(x){
    const{
      t:V
    }=$e(),
    g=nt(),
    o=rt(),
    H=et(),
    G=ut(),
    $=h(g.query.tab==="categories"?"categories":"blogs"),
    z=r=>{
      $.value=r,
      o.replace({
        query:{
          ...g.query,
          tab:r
        }
      }),
      r==="categories"?ie():R()
    };we(()=>g.query.tab,
    r=>{
      r==="categories"&&$.value!=="categories"?($.value="categories",
      ie()):r!=="categories"&&$.value!=="blogs"&&($.value="blogs",
      R())
    });const C=M(()=>[{
      title:"home"
    },
    {
      title:"website"
    },
    {
      title:$.value==="blogs"?"blogs":"blogCategories"
    }]),
    B=h(""),
    E=h(0),
    j=h(1),
    W=h([]),
    Q=h(!0),
    d=h(!1),
    m=h({
      page:1,
      itemsPerPage:10,
      sortBy:[],
      groupBy:[],
      search:void 0
    }),
    y=h(!1),
    X=h(!1),
    s=h(null),
    _=h(!1),
    b=h(""),
    U=h(""),
    q=h(!1),
    O=M(()=>[{
      title:V("image",
      "الصورة"),
      key:"image",
      sortable:!1,
      width:"60px"
    },
    {
      title:V("link",
      "الرابط"),
      key:"slug",
      sortable:!1,
      width:"22%"
    },
    {
      title:V("title",
      "العنوان"),
      key:"title",
      sortable:!1,
      width:"38%"
    },
    {
      title:V("created_at",
      "تم الإنشاء في"),
      key:"created_at",
      sortable:!1,
      width:"18%"
    },
    {
      title:V("actions",
      "الإجراءات"),
      key:"actions",
      sortable:!1,
      width:"14%",
      align:"center"
    }]),
    J=r=>{
      if(!r)return"-";try{
        const c=new Date(r);if(isNaN(c.getTime()))return r;const a=c.getFullYear(),
        k=String(c.getMonth()+1).padStart(2,
        "0"),
        ne=String(c.getDate()).padStart(2,
        "0");return`${a}-${k}-${ne}`
      }catch{
        return r
      }
    },
    Y=r=>r?r.startsWith("/")?r:`/${r}`:"-",
    K=(r,
    c)=>{
      var k,
      ne;const a=(r==null?void 0:r.translation)||{
        
      };return c==="ar"?((k=a.title)==null?void 0:k.ar)||(r==null?void 0:r.title)||"-":((ne=a.title)==null?void 0:ne.en)||""
    },
    R=async()=>{
      var r,
      c,
      a,
      k,
      ne,
      fe;Q.value=!0,
      d.value=!0;try{
        const S=(a=(c=(await H.fetchBlogs({
          search:((r=B.value)==null?void 0:r.trim())||void 0,
          page:m.value.page,
          per_page:m.value.itemsPerPage
        })).data)==null?void 0:c.body)==null?void 0:a.blogs;W.value=(S==null?void 0:S.data)||[],
        E.value=((k=S==null?void 0:S.paginate)==null?void 0:k.total)||0,
        j.value=((ne=S==null?void 0:S.paginate)==null?void 0:ne.last_page)||1,
        (fe=S==null?void 0:S.paginate)!=null&&fe.current_page&&(m.value.page=S.paginate.current_page)
      }catch(ye){
        console.error("Fetch blogs error",
        ye),
        W.value=[],
        E.value=0,
        j.value=1
      }finally{
        Q.value=!1,
        d.value=!1
      }
    },
    Z=()=>{
      m.value.page=1,
      R()
    },
    ae=r=>{
      Q.value||(m.value.page=r,
      R())
    },
    P=()=>{
      s.value=null,
      y.value=!0
    },
    me=async r=>{
      var c,
      a;if(s.value=r,
      y.value=!0,
      r!=null&&r.slug)try{
        const k=await H.fetchBlog(r.slug);(a=(c=k.data)==null?void 0:c.body)!=null&&a.blog&&(s.value=k.data.body.blog)
      }catch(k){
        console.error("Error fetching blog details for edit",
        k)
      }
    },
    Pe=async r=>{
      var c,
      a;if(s.value=r,
      X.value=!0,
      r!=null&&r.slug)try{
        const k=await H.fetchBlog(r.slug);(a=(c=k.data)==null?void 0:c.body)!=null&&a.blog&&(s.value=k.data.body.blog)
      }catch(k){
        console.error("Error fetching blog details for view",
        k)
      }
    },
    Ve=r=>{
      var c,
      a;b.value=r.id||r.slug,
      U.value=((a=(c=r.translation)==null?void 0:c.title)==null?void 0:a.ar)||r.title||r.slug||"",
      _.value=!0
    },
    Ie=async()=>{
      if(b.value){
        q.value=!0;try{
          await H.deleteBlog(b.value),
          _.value=!1,
          b.value="",
          U.value="",
          await R()
        }catch(r){
          console.error("Error deleting blog",
          r)
        }finally{
          q.value=!1
        }
      }
    },
    v=h(""),
    l=h(0),
    w=h(1),
    u=h([]),
    L=h(!0),
    I=h(!1),
    N=h({
      page:1,
      itemsPerPage:10,
      sortBy:[],
      groupBy:[],
      search:void 0
    }),
    se=h(!1),
    de=h(!1),
    ee=h(null),
    oe=h(!1),
    le=h(""),
    ce=h(""),
    ue=h(!1),
    A=M(()=>[{
      title:V("id",
      "#"),
      key:"id",
      sortable:!1,
      width:"120px"
    },
    {
      title:V("category_name",
      "اسم التصنيف"),
      key:"name",
      sortable:!1,
      width:"72%"
    },
    {
      title:V("actions",
      "الإجراءات"),
      key:"actions",
      sortable:!1,
      width:"14%",
      align:"center"
    }]),
    te=(r,
    c)=>{
      var k;const a=((k=r==null?void 0:r.translation)==null?void 0:k.name)||(r==null?void 0:r.name);return c==="ar"?(a==null?void 0:a.ar)||(typeof(r==null?void 0:r.name)=="string"?r.name:"")||"-":(a==null?void 0:a.en)||""
    },
    ie=async()=>{
      var r,
      c,
      a,
      k,
      ne,
      fe;L.value=!0,
      I.value=!0;try{
        const S=(a=(c=(await G.fetchBlogCategories({
          search:((r=v.value)==null?void 0:r.trim())||void 0,
          page:N.value.page
        })).data)==null?void 0:c.body)==null?void 0:a.blog_category;u.value=(S==null?void 0:S.data)||[],
        l.value=((k=S==null?void 0:S.paginate)==null?void 0:k.total)||0,
        w.value=((ne=S==null?void 0:S.paginate)==null?void 0:ne.last_page)||1,
        (fe=S==null?void 0:S.paginate)!=null&&fe.current_page&&(N.value.page=S.paginate.current_page)
      }catch(ye){
        console.error("Fetch categories error",
        ye),
        u.value=[],
        l.value=0,
        w.value=1
      }finally{
        L.value=!1,
        I.value=!1
      }
    },
    Ce=()=>{
      N.value.page=1,
      ie()
    },
    Be=r=>{
      L.value||(N.value.page=r,
      ie())
    },
    Se=()=>{
      ee.value=null,
      se.value=!0
    },
    Ee=r=>{
      ee.value=r,
      se.value=!0
    },
    at=r=>{
      ee.value=r,
      de.value=!0
    },
    st=r=>{
      var c,
      a;le.value=r.id,
      ce.value=((a=(c=r.translation)==null?void 0:c.name)==null?void 0:a.ar)||(typeof r.name=="string"?r.name:"")||`#${r.id}`,
      oe.value=!0
    },
    ot=async()=>{
      if(le.value){
        ue.value=!0;try{
          await G.deleteBlogCategory(Number(le.value)),
          oe.value=!1,
          le.value="",
          ce.value="",
          await ie()
        }catch(r){
          console.error("Error deleting category",
          r)
        }finally{
          ue.value=!1
        }
      }
    };return Ye(()=>{
      $.value==="categories"?ie():R()
    }),
    (r,
    c)=>(p(),
    f("section",
    yo,
    [n(" Breadcrumb & Header matching Applications top header "),
    D(dt,
    {
      title:$.value==="blogs"?"blogs":"blogCategories",
      "breadcrumb-parent":"home",
      "breadcrumb-current":$.value==="blogs"?"blogs":"blogCategories",
      breadcrumbs:C.value,
      "btn-label":$.value==="blogs"?"add_blog":"add_blog_category",
      onBtnClick:c[0]||(c[0]=a=>$.value==="blogs"?P():Se())
    },
    null,
    8,
    ["title",
    "breadcrumb-current",
    "breadcrumbs",
    "btn-label"]),
    n(" Main Table Wrapper "),
    e("div",
    wo,
    [e("div",
    Do,
    [n(" ── Top Tabs Bar (matching Applications module: feature-list) ── "),
    e("div",
    $o,
    [e("div",
    ko,
    [n(" Tab 1: Blogs "),
    e("button",
    {
      type:"button",
      class:Ne(["apps-tab-btn",
      {
        "is-active":$.value==="blogs"
      }]),
      onClick:c[1]||(c[1]=a=>z("blogs"))
    },
    [e("span",
    Vo,
    i(t(V)("blogs",
    "المدونة")),
    1),
    E.value>0?(p(),
    f("span",
    Co,
    i(E.value),
    1)):n("v-if",
    !0)],
    2),
    n(" Tab 2: Categories "),
    e("button",
    {
      type:"button",
      class:Ne(["apps-tab-btn",
      {
        "is-active":$.value==="categories"
      }]),
      onClick:c[2]||(c[2]=a=>z("categories"))
    },
    [e("span",
    Bo,
    i(t(V)("blogCategories",
    "التصنيفات")),
    1),
    l.value>0?(p(),
    f("span",
    So,
    i(l.value),
    1)):n("v-if",
    !0)],
    2)])]),
    n(" ══════════════ TAB 1: BLOGS CONTENT ══════════════ "),
    $.value==="blogs"?(p(),
    f(be,
    {
      key:0
    },
    [n(" Toolbar: count + search "),
    D(Fe,
    {
      modelValue:B.value,
      "onUpdate:modelValue":c[3]||(c[3]=a=>B.value=a),
      "search-placeholder":"search_blog",
      "total-count":E.value,
      "count-label":"blogs",
      onSearch:Z
    },
    null,
    8,
    ["modelValue",
    "total-count"]),
    n(" Loading Skeleton "),
    Q.value?(p(),
    ge(qe,
    {
      key:0,
      headers:O.value,
      "row-count":7
    },
    null,
    8,
    ["headers"])):(p(),
    f(be,
    {
      key:1
    },
    [n(" Data Table Server "),
    D(t(We),
    {
      "items-per-page":m.value.itemsPerPage,
      "onUpdate:itemsPerPage":c[5]||(c[5]=a=>m.value.itemsPerPage=a),
      page:m.value.page,
      "onUpdate:page":c[6]||(c[6]=a=>m.value.page=a),
      hover:"",
      items:W.value,
      "items-length":E.value,
      headers:O.value,
      class:"blogs-data-table text-no-wrap rounded-0",
      "onUpdate:options":c[7]||(c[7]=a=>m.value=a)
    },
    {
      "no-data":F(()=>[e("div",
      Eo,
      [e("span",
      xo,
      [D(Re,
      {
        icon:"mdi-post-outline",
        size:"24"
      })]),
      e("p",
      Uo,
      i(t(V)("no_data_available",
      "لا يوجد بيانات")),
      1),
      e("p",
      To,
      i(t(V)("table_empty_hint",
      "جرّب تعديل البحث أو أضف عنصرًا جديدًا")),
      1)])]),
      "item.image":F(({
        item:a
      })=>[e("div",
      Lo,
      [a.raw.image?(p(),
      f("img",
      {
        key:0,
        src:a.raw.image,
        alt:"blog-thumb",
        class:"blogs-table__thumb"
      },
      null,
      8,
      Ao)):(p(),
      f("div",
      Po,
      Mo))])]),
      "item.slug":F(({
        item:a
      })=>[e("span",
      {
        class:"blogs-table__slug",
        title:a.raw.slug,
        dir:"ltr"
      },
      i(Y(a.raw.slug)),
      9,
      zo)]),
      "item.title":F(({
        item:a
      })=>[e("div",
      No,
      [e("span",
      {
        class:"blogs-table__title-ar",
        title:K(a.raw,
        "ar")
      },
      i(K(a.raw,
      "ar")),
      9,
      Fo),
      K(a.raw,
      "en")?(p(),
      f("span",
      {
        key:0,
        class:"blogs-table__title-en",
        dir:"ltr",
        title:K(a.raw,
        "en")
      },
      i(K(a.raw,
      "en")),
      9,
      qo)):n("v-if",
      !0)])]),
      "item.created_at":F(({
        item:a
      })=>[e("span",
      Ro,
      i(J(a.raw.created_at)),
      1)]),
      "item.actions":F(({
        item:a
      })=>[D(je,
      {
        "show-view":"",
        "show-edit":"",
        "show-delete":"",
        "onClick:view":k=>Pe(a.raw),
        "onClick:edit":k=>me(a.raw),
        "onClick:delete":k=>Ve(a.raw)
      },
      null,
      8,
      ["onClick:view",
      "onClick:edit",
      "onClick:delete"])]),
      bottom:F(()=>[D(Oe,
      {
        page:m.value.page,
        "onUpdate:page":c[4]||(c[4]=a=>m.value.page=a),
        "items-per-page":m.value.itemsPerPage,
        "total-items":E.value,
        "total-pages":j.value,
        loading:d.value,
        onChange:ae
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
    2112))],
    64)):(p(),
    f(be,
    {
      key:1
    },
    [n(" ══════════════ TAB 2: CATEGORIES CONTENT ══════════════ "),
    n(" Toolbar: count + search "),
    D(Fe,
    {
      modelValue:v.value,
      "onUpdate:modelValue":c[8]||(c[8]=a=>v.value=a),
      "search-placeholder":"search_category",
      "total-count":l.value,
      "count-label":"blogCategories",
      onSearch:Ce
    },
    null,
    8,
    ["modelValue",
    "total-count"]),
    n(" Loading Skeleton "),
    L.value?(p(),
    ge(qe,
    {
      key:0,
      headers:A.value,
      "row-count":7
    },
    null,
    8,
    ["headers"])):(p(),
    f(be,
    {
      key:1
    },
    [n(" Data Table Server "),
    D(t(We),
    {
      "items-per-page":N.value.itemsPerPage,
      "onUpdate:itemsPerPage":c[10]||(c[10]=a=>N.value.itemsPerPage=a),
      page:N.value.page,
      "onUpdate:page":c[11]||(c[11]=a=>N.value.page=a),
      hover:"",
      items:u.value,
      "items-length":l.value,
      headers:A.value,
      class:"blogs-data-table text-no-wrap rounded-0",
      "onUpdate:options":c[12]||(c[12]=a=>N.value=a)
    },
    {
      "no-data":F(()=>[e("div",
      jo,
      [e("span",
      Oo,
      [D(Re,
      {
        icon:"mdi-shape-outline",
        size:"24"
      })]),
      e("p",
      Ho,
      i(t(V)("no_data_available",
      "لا يوجد بيانات")),
      1),
      e("p",
      Qo,
      i(t(V)("table_empty_hint",
      "جرّب تعديل البحث أو أضف عنصرًا جديدًا")),
      1)])]),
      "item.id":F(({
        item:a
      })=>[e("span",
      Go,
      " #"+i(a.raw.id),
      1)]),
      "item.name":F(({
        item:a
      })=>[e("div",
      Wo,
      [e("span",
      {
        class:"blogs-table__title-ar",
        title:te(a.raw,
        "ar")
      },
      i(te(a.raw,
      "ar")),
      9,
      Jo),
      te(a.raw,
      "en")?(p(),
      f("span",
      {
        key:0,
        class:"blogs-table__title-en",
        dir:"ltr",
        title:te(a.raw,
        "en")
      },
      i(te(a.raw,
      "en")),
      9,
      Yo)):n("v-if",
      !0)])]),
      "item.actions":F(({
        item:a
      })=>[D(je,
      {
        "show-view":"",
        "show-edit":"",
        "show-delete":"",
        "onClick:view":k=>at(a.raw),
        "onClick:edit":k=>Ee(a.raw),
        "onClick:delete":k=>st(a.raw)
      },
      null,
      8,
      ["onClick:view",
      "onClick:edit",
      "onClick:delete"])]),
      bottom:F(()=>[D(Oe,
      {
        page:N.value.page,
        "onUpdate:page":c[9]||(c[9]=a=>N.value.page=a),
        "items-per-page":N.value.itemsPerPage,
        "total-items":l.value,
        "total-pages":w.value,
        loading:I.value,
        onChange:Be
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
    2112))],
    64))])]),
    n(" ══════════════ MODALS ══════════════ "),
    n(" Blogs: Add / Edit Dialog "),
    D(xs,
    {
      "is-dialog-visible":y.value,
      "onUpdate:isDialogVisible":c[13]||(c[13]=a=>y.value=a),
      "blog-data":s.value,
      onSuccess:R
    },
    null,
    8,
    ["is-dialog-visible",
    "blog-data"]),
    n(" Blogs: Show / View Dialog "),
    D(fo,
    {
      "is-dialog-visible":X.value,
      "onUpdate:isDialogVisible":c[14]||(c[14]=a=>X.value=a),
      "blog-data":s.value
    },
    null,
    8,
    ["is-dialog-visible",
    "blog-data"]),
    n(" Blogs: Delete Confirmation Dialog "),
    D(He,
    {
      "is-dialog-visible":_.value,
      "onUpdate:isDialogVisible":c[15]||(c[15]=a=>_.value=a),
      "manager-name":U.value,
      "is-loading":q.value,
      onConfirm:Ie
    },
    null,
    8,
    ["is-dialog-visible",
    "manager-name",
    "is-loading"]),
    n(" Categories: Add / Edit Dialog "),
    D(Pt,
    {
      "is-dialog-visible":se.value,
      "onUpdate:isDialogVisible":c[16]||(c[16]=a=>se.value=a),
      "category-data":ee.value,
      onSuccess:ie
    },
    null,
    8,
    ["is-dialog-visible",
    "category-data"]),
    n(" Categories: Show / View Dialog "),
    D(oa,
    {
      "is-dialog-visible":de.value,
      "onUpdate:isDialogVisible":c[17]||(c[17]=a=>de.value=a),
      "category-data":ee.value
    },
    null,
    8,
    ["is-dialog-visible",
    "category-data"]),
    n(" Categories: Delete Confirmation Dialog "),
    D(He,
    {
      "is-dialog-visible":oe.value,
      "onUpdate:isDialogVisible":c[18]||(c[18]=a=>oe.value=a),
      "manager-name":ce.value,
      "is-loading":ue.value,
      onConfirm:ot
    },
    null,
    8,
    ["is-dialog-visible",
    "manager-name",
    "is-loading"])]))
  }
});const Dl=ke(Ko,[["__file","/home/runner/work/1/s/src/modules/websiteBlogs/pages/list/index.vue"]]);export{
  Dl as default
};
