import{
  d as y,
  C as q,
  a3 as M,
  l as _,
  E as m,
  o as p,
  b as D,
  x as h,
  n as e,
  p as l,
  y as n,
  t as s,
  s as C,
  aw as x,
  Q as B,
  c as b,
  _ as L
}from"./index-87b322fb.js";import{
  r as P
}from"./validators-b14f90e1.js";import{
  V as S
}from"./VForm-4c39e3d1.js";import{
  a as N
}from"./VTextField-0a25674a.js";import{
  V as T
}from"./VDialog-d06e9945.js";const F={
  class:"ds-dialog"
},H={
  class:"ds-dialog__header"
},j={
  class:"ds-dialog__title"
},E=["aria-label"],I=e("svg",{
  width:"14",
  height:"14",
  viewBox:"0 0 14 14",
  fill:"none"
},[e("path",{
  d:"M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5",
  stroke:"currentColor",
  "stroke-width":"1.5",
  "stroke-linecap":"round",
  "stroke-linejoin":"round"
})],-1),Q=[I],U={
  class:"ds-dialog__body"
},W={
  class:"ds-confirm"
},Z=e("div",{
  class:"ds-confirm__icon"
},[e("svg",{
  width:"26",
  height:"26",
  viewBox:"0 0 24 24",
  fill:"none",
  xmlns:"http://www.w3.org/2000/svg"
},[e("path",{
  d:"M12 9V14M12 17.5V18M10.29 3.86L1.82 18C1.64537 18.3024 1.55296 18.6453 1.55199 18.9945C1.55101 19.3437 1.64151 19.6871 1.81445 19.9905C1.98738 20.2939 2.23675 20.5467 2.53771 20.7239C2.83867 20.901 3.1805 20.9962 3.53 21H20.47C20.8195 20.9962 21.1613 20.901 21.4623 20.7239C21.7633 20.5467 22.0126 20.2939 22.1856 19.9905C22.3585 19.6871 22.449 19.3437 22.448 18.9945C22.447 18.6453 22.3546 18.3024 22.18 18L13.71 3.86C13.5317 3.56611 13.2807 3.32313 12.9812 3.15449C12.6817 2.98585 12.3437 2.89746 12 2.89746C11.6563 2.89746 11.3183 2.98585 11.0188 3.15449C10.7193 3.32313 10.4683 3.56611 10.29 3.86Z",
  stroke:"currentColor",
  "stroke-width":"2",
  "stroke-linecap":"round",
  "stroke-linejoin":"round"
})])],-1),$={
  class:"ds-confirm__title"
},z={
  class:"ds-confirm__text"
},A={
  key:0,
  class:"d-block mt-1"
},G={
  key:0,
  class:"ds-field"
},J={
  class:"ds-label"
},K={
  class:"ds-dialog__footer"
},O=["disabled"],R=e("svg",{
  width:"14",
  height:"14",
  viewBox:"0 0 14 14",
  fill:"none"
},[e("path",{
  d:"M11.0833 4.08333L10.5776 11.1662C10.5566 11.4605 10.4249 11.736 10.209 11.9371C9.99304 12.1382 9.70891 12.25 9.41383 12.25H4.58616C4.29108 12.25 4.00695 12.1382 3.79101 11.9371C3.57507 11.736 3.44336 11.4605 3.42241 11.1662L2.91666 4.08333M5.83333 6.41667V9.91667M8.16666 6.41667V9.91667M8.74999 4.08333V2.33333C8.74999 2.17862 8.68854 2.03025 8.57914 1.92085C8.46974 1.81146 8.32137 1.75 8.16666 1.75H5.83333C5.67862 1.75 5.53025 1.81146 5.42085 1.92085C5.31145 2.03025 5.24999 2.17862 5.24999 2.33333V4.08333M2.33333 4.08333H11.6667",
  stroke:"currentColor",
  "stroke-width":"1.2",
  "stroke-linecap":"round",
  "stroke-linejoin":"round"
})],-1),X=y({
  __name:"ConfirmDeleteManagerDialog",
  props:{
    isDialogVisible:{
      type:Boolean,
      required:!0
    },
    managerName:{
      type:String,
      required:!1,
      default:""
    },
    questionText:{
      type:String,
      required:!1,
      default:""
    },
    isLoading:{
      type:Boolean,
      required:!1,
      default:!1
    },
    requirePassword:{
      type:Boolean,
      required:!1,
      default:!1
    },
    errorMessage:{
      type:String,
      required:!1,
      default:""
    }
  },
  emits:["update:isDialogVisible",
  "confirm"],
  setup(w,
  {
    emit:c
  }){
    const d=w,
    {
      t:o
    }=q(),
    {
      global:V
    }=M(),
    g=_(),
    i=_(""),
    u=_(!1),
    r=_("");m(()=>d.isDialogVisible,
    t=>{
      t&&(i.value="",
      u.value=!1,
      r.value="")
    }),
    m(()=>d.errorMessage,
    t=>{
      r.value=t||""
    }),
    m(i,
    ()=>{
      r.value&&(r.value="")
    });const v=()=>{
      i.value="",
      r.value="",
      c("update:isDialogVisible",
      !1)
    },
    k=async()=>{
      var t;if(d.requirePassword){
        const a=await((t=g.value)==null?void 0:t.validate());if(!(a!=null&&a.valid))return;if(!i.value||!i.value.trim()){
          r.value=o("field_required")||"هذا الحقل مطلوب";return
        }c("confirm",
        i.value)
      }else c("confirm")
    };return(t,
    a)=>(p(),
    D(T,
    {
      "model-value":d.isDialogVisible,
      theme:s(V).name.value,
      "max-width":"420",
      persistent:"",
      "onUpdate:modelValue":a[2]||(a[2]=f=>c("update:isDialogVisible",
      f))
    },
    {
      default:h(()=>[e("div",
      F,
      [l(" Header "),
      e("div",
      H,
      [e("h3",
      j,
      n(s(o)("confirm_delete")),
      1),
      e("button",
      {
        type:"button",
        class:"ds-dialog__close",
        "aria-label":s(o)("close"),
        onClick:v
      },
      Q,
      8,
      E)]),
      l(" Body "),
      C(s(S),
      {
        ref_key:"refForm",
        ref:g,
        onSubmit:x(k,
        ["prevent"])
      },
      {
        default:h(()=>[e("div",
        U,
        [e("div",
        W,
        [l(" Warning Icon "),
        Z,
        l(" Question "),
        e("h4",
        $,
        n(t.questionText||s(o)("confirm_delete_user_question",
        {
          name:t.managerName
        })),
        1),
        l(" Subtitle "),
        e("p",
        z,
        [B(n(s(o)("action_cannot_be_undone"))+" ",
        1),
        d.requirePassword?(p(),
        b("span",
        A,
        n(s(o)("confirm_password_to_delete")),
        1)):l("v-if",
        !0)])]),
        l(" Password field if requirePassword is true "),
        d.requirePassword?(p(),
        b("div",
        G,
        [e("label",
        J,
        n(s(o)("password")),
        1),
        C(N,
        {
          modelValue:i.value,
          "onUpdate:modelValue":a[0]||(a[0]=f=>i.value=f),
          type:u.value?"text":"password",
          rules:[s(P)(i.value,
          s(o))],
          "error-messages":r.value?[r.value]:[],
          placeholder:"••••••••",
          density:"compact",
          "hide-details":"auto",
          "append-inner-icon":u.value?"mdi-eye-off-outline":"mdi-eye-outline",
          autofocus:"",
          "onClick:appendInner":a[1]||(a[1]=f=>u.value=!u.value)
        },
        null,
        8,
        ["modelValue",
        "type",
        "rules",
        "error-messages",
        "append-inner-icon"])])):l("v-if",
        !0)]),
        l(" Footer "),
        e("div",
        K,
        [e("button",
        {
          type:"button",
          class:"ds-btn ds-btn--outline",
          onClick:v
        },
        n(s(o)("cancel")),
        1),
        e("button",
        {
          type:"submit",
          class:"ds-btn ds-btn--destructive",
          disabled:t.isLoading
        },
        [R,
        e("span",
        null,
        n(t.isLoading?s(o)("loading"):s(o)("delete")),
        1)],
        8,
        O)])]),
        _:1
      },
      8,
      ["onSubmit"])])]),
      _:1
    },
    8,
    ["model-value",
    "theme"]))
  }
}),ae=L(X,[["__file","/home/runner/work/1/s/src/modules/admin/components/dialogs/ConfirmDeleteManagerDialog.vue"]]);export{
  ae as C
};
