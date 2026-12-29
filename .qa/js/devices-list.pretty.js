import {
  d as le,
  C as oe,
  D as P,
  l as y,
  E as fe,
  r as we,
  o as g,
  b as te,
  x as N,
  n as e,
  t as a,
  p as n,
  y as d,
  s as V,
  aw as ye,
  v as ne,
  c as w,
  ak as De,
  af as ve,
  ah as pe,
  ai as he,
  _ as de,
  F as ie,
  L as ke,
  az as Ve,
  aE as $e,
  aD as Ce,
  V as xe,
  aF as Se,
} from "./index-87b322fb.js";
import { T as Ee } from "./TablePagination-44cde2b3.js";
import { C as Pe } from "./ConfirmDeleteManagerDialog-f85a9397.js";
import { n as Q } from "./toast-eeae9b3d.js";
import { r as z, i as Y } from "./validators-b14f90e1.js";
import { V as Te } from "./VForm-4c39e3d1.js";
import { a as Z } from "./VTextField-0a25674a.js";
import { V as ee } from "./VTextarea-cda6f7d5.js";
import { V as me } from "./VDialog-d06e9945.js";
import { d as ge } from "./newLogo-d59a1fc9.js";
import { d as Me } from "./devicesStore-62b44b52.js";
import { V as Ue } from "./VDataTableServer-bf515997.js";
import "./form-55668c50.js";
import "./VSelect-5d63176b.js";
import "./VList-28c6a7e3.js";
import "./createSimpleFunctional-44052aae.js";
import "./VAvatar-cdc35700.js";
import "./VDivider-24bd21fc.js";
import "./VCheckboxBtn-acc29163.js";
import "./VSelectionControl-38cab5ae.js";
import "./VChip-8bb2e18a.js";
import "./filter-c67effdc.js";
const K = (M) => (pe("data-v-27214b75"), (M = M()), he(), M),
  Be = ["dir"],
  Ae = { class: "ds-dialog__header" },
  Ie = { class: "ds-dialog__title" },
  Le = ["aria-label"],
  Ne = K(() =>
    e(
      "svg",
      {
        width: "14",
        height: "14",
        viewBox: "0 0 14 14",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
      },
      [
        e("path", {
          d: "M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5",
          stroke: "currentColor",
          "stroke-width": "1.4",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
      ],
      -1,
    ),
  ),
  Fe = [Ne],
  je = { class: "ds-dialog__body" },
  We = { class: "ds-field" },
  Oe = { class: "ds-label" },
  Re = { key: 0, class: "device-modal__upload-preview" },
  He = ["src"],
  ze = { class: "device-modal__upload-info" },
  Ge = { class: "device-modal__upload-change" },
  Je = K(() => e("span", { class: "ds-upload__hint" }, "PNG, JPG حتى 2MB", -1)),
  qe = K(() =>
    e(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        width: "14",
        height: "14",
        viewBox: "0 0 14 14",
        fill: "none",
      },
      [
        e("path", {
          d: "M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5",
          stroke: "currentColor",
          "stroke-width": "1.2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
      ],
      -1,
    ),
  ),
  Qe = [qe],
  Ke = { key: 1, class: "device-modal__upload-placeholder" },
  Xe = K(() =>
    e(
      "div",
      { class: "ds-upload__icon" },
      [
        e(
          "svg",
          {
            xmlns: "http://www.w3.org/2000/svg",
            width: "28",
            height: "28",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
          },
          [
            e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "3" }),
            e("circle", { cx: "8.5", cy: "8.5", r: "1.5" }),
            e("path", { d: "m21 15-5-5L5 21" }),
          ],
        ),
      ],
      -1,
    ),
  ),
  Ye = { class: "ds-upload__hint" },
  Ze = { key: 0, class: "ds-error" },
  et = { class: "ds-row" },
  tt = { class: "ds-field" },
  st = { class: "ds-label" },
  at = { key: 0, class: "ds-error" },
  it = { class: "ds-field" },
  lt = { class: "ds-label" },
  ot = { key: 0, class: "ds-error" },
  nt = { class: "ds-row" },
  dt = { class: "ds-field" },
  rt = { class: "ds-label" },
  ct = { key: 0, class: "ds-error" },
  ut = { class: "ds-field" },
  _t = { class: "ds-label" },
  vt = { key: 0, class: "ds-error" },
  pt = { class: "ds-row" },
  ht = { class: "ds-field" },
  mt = { class: "ds-label" },
  gt = { class: "ds-field" },
  bt = { class: "ds-label" },
  ft = { class: "ds-field" },
  wt = { class: "ds-label" },
  yt = { class: "ds-editor", dir: "rtl" },
  Dt = { key: 0, class: "ds-error" },
  kt = { class: "ds-field" },
  Vt = { class: "ds-label" },
  $t = { class: "ds-editor", dir: "ltr" },
  Ct = { key: 0, class: "ds-error" },
  xt = { class: "ds-row" },
  St = { class: "ds-field" },
  Et = { class: "ds-label" },
  Pt = { class: "ds-field" },
  Tt = { class: "ds-label" },
  Mt = { class: "ds-toggle-row" },
  Ut = { class: "device-modal__switch-label", for: "device-active-switch" },
  Bt = { class: "device-modal__switch" },
  At = ["checked"],
  It = K(() => e("span", { class: "device-modal__slider" }, null, -1)),
  Lt = { class: "ds-dialog__footer" },
  Nt = ["disabled"],
  Ft = ["disabled"],
  jt = le({
    __name: "DeviceAddEditDialog",
    props: {
      isDialogVisible: { type: Boolean, required: !0 },
      deviceData: { type: [Object, null], required: !1, default: null },
    },
    emits: ["update:isDialogVisible", "success"],
    setup(M, { emit: x }) {
      const m = M,
        { t: l, locale: G } = oe(),
        I = P(() => {
          var h;
          return !!((h = m.deviceData) != null && h.id);
        }),
        b = y(!1),
        F = y(),
        T = y(),
        o = y({
          id: null,
          slug: "",
          title_ar: "",
          title_en: "",
          label_ar: "",
          label_en: "",
          short_description_ar: "",
          short_description_en: "",
          description_ar: "",
          description_en: "",
          content_ar: "",
          content_en: "",
          is_active: 1,
        }),
        f = y(null),
        $ = y(""),
        E = y(!1),
        p = y({}),
        U = y({
          debug: "warn",
          placeholder: "Type description...",
          readOnly: !1,
          theme: "snow",
        }),
        B = (h) => {
          ((o.value.description_ar = h),
            Y(h) || delete p.value["description.ar"]);
        },
        L = (h) => {
          ((o.value.description_en = h),
            Y(h) || delete p.value["description.en"]);
        },
        j = () => {
          const h = l("field_required");
          return (
            Y(o.value.description_ar)
              ? (p.value["description.ar"] = h)
              : delete p.value["description.ar"],
            Y(o.value.description_en)
              ? (p.value["description.en"] = h)
              : delete p.value["description.en"],
            !p.value["description.ar"] && !p.value["description.en"]
          );
        },
        W = () => {
          ((o.value = {
            id: null,
            slug: "",
            title_ar: "",
            title_en: "",
            label_ar: "",
            label_en: "",
            short_description_ar: "",
            short_description_en: "",
            description_ar: "",
            description_en: "",
            content_ar: "",
            content_en: "",
            is_active: 1,
          }),
            (f.value = null),
            ($.value = ""),
            (E.value = !1),
            (p.value = {}),
            T.value && (T.value.value = ""));
        },
        s = (h, c) => {
          if (!h) return "";
          let u = h;
          if (typeof h == "string") {
            const t = h.trim();
            if (
              (t.startsWith("{") && t.endsWith("}")) ||
              (t.startsWith("[") && t.endsWith("]"))
            )
              try {
                u = JSON.parse(t);
              } catch {
                return c === "ar" ? h : "";
              }
            else return c === "ar" ? h : "";
          }
          return u && typeof u == "object"
            ? u[c] ||
                (c === "ar" ? u.ar || Object.values(u)[0] || "" : u.en || "")
            : c === "ar"
              ? String(u || "")
              : "";
        },
        r = (h) => {
          const c = h.translation || {},
            u = (t, v) => {
              if (c[t] && typeof c[t] == "object" && c[t][v] != null)
                return String(c[t][v]);
              if (c[t] && typeof c[t] == "string") {
                const i = s(c[t], v);
                if (i) return i;
              }
              return h[t] != null ? s(h[t], v) : "";
            };
          ((o.value = {
            id: h.id || null,
            slug: h.slug || "",
            title_ar: u("title", "ar") || u("label", "ar"),
            title_en: u("title", "en") || u("label", "en"),
            label_ar: u("label", "ar"),
            label_en: u("label", "en"),
            short_description_ar: u("short_description", "ar"),
            short_description_en: u("short_description", "en"),
            description_ar: u("description", "ar"),
            description_en: u("description", "en"),
            content_ar: u("content", "ar"),
            content_en: u("content", "en"),
            is_active: h.is_active != null ? Number(h.is_active) : 1,
          }),
            (f.value = null),
            ($.value = h.device_image || h.image || ""),
            (E.value = !1),
            (p.value = {}));
        };
      fe(
        () => m.isDialogVisible,
        (h) => {
          h && m.deviceData ? r(m.deviceData) : W();
        },
        { immediate: !0 },
      );
      const _ = () => {
          x("update:isDialogVisible", !1);
        },
        C = () => {
          var h;
          (h = T.value) == null || h.click();
        },
        A = (h) => {
          var t;
          const u = (t = h.target.files) == null ? void 0 : t[0];
          if (u) {
            if (u.size > 5 * 1024 * 1024) {
              Q(
                l("image_allowed_size", "حجم الصورة لا يتجاوز 5 ميجابايت"),
                "error",
              );
              return;
            }
            if (!u.type.startsWith("image/")) {
              Q(
                l("image_type_error", "يرجى اختيار صورة صحيحة PNG, JPG"),
                "error",
              );
              return;
            }
            ((f.value = u),
              ($.value = URL.createObjectURL(u)),
              (E.value = !0),
              delete p.value.image);
          }
        },
        O = (h) => {
          (h.stopPropagation(),
            (f.value = null),
            ($.value = ""),
            (E.value = !0),
            T.value && (T.value.value = ""));
        },
        ae = async () => {
          var v, i, D, k, R, H, S, re, ce, ue;
          const h = j(),
            c = await ((v = F.value) == null ? void 0 : v.validate());
          if (!(c != null && c.valid) || !h) return;
          b.value = !0;
          const u = new FormData();
          (E.value && f.value && u.append("device_image", f.value),
            u.append("is_active", String(o.value.is_active)),
            u.append("title[ar]", o.value.title_ar.trim()),
            u.append("title[en]", o.value.title_en.trim()),
            u.append("label[ar]", (o.value.label_ar || "").trim()),
            u.append("label[en]", (o.value.label_en || "").trim()),
            u.append(
              "short_description[ar]",
              (o.value.short_description_ar || "").trim(),
            ),
            u.append(
              "short_description[en]",
              (o.value.short_description_en || "").trim(),
            ),
            u.append("description[ar]", (o.value.description_ar || "").trim()),
            u.append("description[en]", (o.value.description_en || "").trim()),
            u.append("content[ar]", (o.value.content_ar || "").trim()),
            u.append("content[en]", (o.value.content_en || "").trim()));
          const t =
            o.value.slug || o.value.title_en.trim() || String(o.value.id || "");
          u.append("slug", t);
          try {
            if (I.value && (i = m.deviceData) != null && i.id) {
              const J = m.deviceData.slug || m.deviceData.id;
              u.append("_method", "patch");
              const q = await ve.post(`/devices/devices/${J}`, u);
              Q(
                ((D = q.data) == null ? void 0 : D.message) ||
                  l("success", "تم الحفظ بنجاح"),
                ((k = q.data) == null ? void 0 : k.status) || "success",
              );
            } else {
              const J = await ve.post("/devices/devices", u);
              Q(
                ((R = J.data) == null ? void 0 : R.message) ||
                  l("success", "تمت الإضافة بنجاح"),
                ((H = J.data) == null ? void 0 : H.status) || "success",
              );
            }
            (x("update:isDialogVisible", !1), x("success"));
          } catch (J) {
            const q =
                ((re = (S = J.response) == null ? void 0 : S.data) == null
                  ? void 0
                  : re.body) || {},
              be =
                ((ue = (ce = J.response) == null ? void 0 : ce.data) == null
                  ? void 0
                  : ue.message) || l("something_went_wrong", "حدث خطأ ما");
            (Q(be, "error"),
              typeof q == "object" &&
                Object.entries(q).forEach(([_e, X]) => {
                  Array.isArray(X)
                    ? (p.value[_e] = X[0])
                    : typeof X == "string" && (p.value[_e] = X);
                }));
          } finally {
            b.value = !1;
          }
        };
      return (h, c) => {
        const u = we("QuillEditor");
        return (
          g(),
          te(
            me,
            {
              "model-value": m.isDialogVisible,
              width: "784",
              persistent: "",
              "scroll-strategy": "none",
              "onUpdate:modelValue":
                c[13] || (c[13] = (t) => x("update:isDialogVisible", t)),
            },
            {
              default: N(() => [
                e(
                  "div",
                  { class: "ds-dialog", dir: a(G) === "ar" ? "rtl" : "ltr" },
                  [
                    n(" Header (Node 1:32567 / 35:382: height 53.5px) "),
                    e("div", Ae, [
                      e(
                        "h3",
                        Ie,
                        d(
                          I.value
                            ? a(l)("edit_device", "تعديل جهاز")
                            : a(l)("add_device", "إضافة جهاز"),
                        ),
                        1,
                      ),
                      n(" Close X Button "),
                      e(
                        "button",
                        {
                          type: "button",
                          class: "ds-dialog__close",
                          "aria-label": a(l)("close"),
                          onClick: _,
                        },
                        Fe,
                        8,
                        Le,
                      ),
                    ]),
                    n(" Body (Node 1:32573 / 35:388) "),
                    V(
                      a(Te),
                      {
                        ref_key: "refForm",
                        ref: F,
                        class: "ds-dialog__form",
                        onSubmit: ye(ae, ["prevent"]),
                      },
                      {
                        default: N(() => [
                          e("div", je, [
                            n(" Field 1: ImageUploadField (صورة الجهاز) "),
                            e("div", We, [
                              e(
                                "label",
                                Oe,
                                d(a(l)("device_image", "صورة الجهاز")),
                                1,
                              ),
                              e(
                                "div",
                                {
                                  class: ne([
                                    "ds-upload device-modal__upload",
                                    { "has-image": !!$.value },
                                  ]),
                                  onClick: C,
                                },
                                [
                                  e(
                                    "input",
                                    {
                                      ref_key: "fileInput",
                                      ref: T,
                                      type: "file",
                                      accept:
                                        "image/png, image/jpeg, image/jpg, image/webp",
                                      class: "d-none",
                                      onChange: A,
                                    },
                                    null,
                                    544,
                                  ),
                                  $.value
                                    ? (g(),
                                      w("div", Re, [
                                        e(
                                          "img",
                                          {
                                            src: $.value,
                                            alt: "preview",
                                            class: "device-modal__upload-thumb",
                                          },
                                          null,
                                          8,
                                          He,
                                        ),
                                        e("div", ze, [
                                          e(
                                            "span",
                                            Ge,
                                            d(
                                              a(l)(
                                                "click_to_change_image",
                                                "اضغط لتغيير الصورة",
                                              ),
                                            ),
                                            1,
                                          ),
                                          Je,
                                        ]),
                                        e(
                                          "button",
                                          {
                                            type: "button",
                                            class:
                                              "device-modal__upload-remove",
                                            onClick: O,
                                          },
                                          Qe,
                                        ),
                                      ]))
                                    : (g(),
                                      w("div", Ke, [
                                        Xe,
                                        e(
                                          "p",
                                          Ye,
                                          d(
                                            a(l)(
                                              "upload_device_image_hint",
                                              "اضغط لرفع صورة — PNG, JPG حتى 2MB",
                                            ),
                                          ),
                                          1,
                                        ),
                                      ])),
                                ],
                                2,
                              ),
                              p.value.image
                                ? (g(), w("span", Ze, d(p.value.image), 1))
                                : n("v-if", !0),
                            ]),
                            n(" Row 1: التسمية (عربي) + Naming (English) "),
                            e("div", et, [
                              e("div", tt, [
                                e(
                                  "label",
                                  st,
                                  d(a(l)("title_ar", "العنوان (عربي)")),
                                  1,
                                ),
                                V(
                                  Z,
                                  {
                                    modelValue: o.value.title_ar,
                                    "onUpdate:modelValue":
                                      c[0] ||
                                      (c[0] = (t) => (o.value.title_ar = t)),
                                    rules: [a(z)(o.value.title_ar, a(l))],
                                    placeholder: a(l)(
                                      "placeholder_desc",
                                      "مثال: description",
                                    ),
                                    density: "compact",
                                    variant: "outlined",
                                    "hide-details": "auto",
                                  },
                                  null,
                                  8,
                                  ["modelValue", "rules", "placeholder"],
                                ),
                                p.value["title.ar"] || p.value.title_ar
                                  ? (g(),
                                    w(
                                      "span",
                                      at,
                                      d(
                                        p.value["title.ar"] || p.value.title_ar,
                                      ),
                                      1,
                                    ))
                                  : n("v-if", !0),
                              ]),
                              e("div", it, [
                                e(
                                  "label",
                                  lt,
                                  d(a(l)("title_en", "Title (English)")),
                                  1,
                                ),
                                V(
                                  Z,
                                  {
                                    modelValue: o.value.title_en,
                                    "onUpdate:modelValue":
                                      c[1] ||
                                      (c[1] = (t) => (o.value.title_en = t)),
                                    rules: [a(z)(o.value.title_en, a(l))],
                                    placeholder: a(l)(
                                      "placeholder_desc",
                                      "مثال: description",
                                    ),
                                    density: "compact",
                                    variant: "outlined",
                                    "hide-details": "auto",
                                    dir: "ltr",
                                  },
                                  null,
                                  8,
                                  ["modelValue", "rules", "placeholder"],
                                ),
                                p.value["title.en"] || p.value.title_en
                                  ? (g(),
                                    w(
                                      "span",
                                      ot,
                                      d(
                                        p.value["title.en"] || p.value.title_en,
                                      ),
                                      1,
                                    ))
                                  : n("v-if", !0),
                              ]),
                            ]),
                            n(
                              " Label ar/en (separate field, restored from master) ",
                            ),
                            e("div", nt, [
                              e("div", dt, [
                                e(
                                  "label",
                                  rt,
                                  d(a(l)("label_ar", "العنوان الفرعي (عربي)")),
                                  1,
                                ),
                                V(
                                  Z,
                                  {
                                    modelValue: o.value.label_ar,
                                    "onUpdate:modelValue":
                                      c[2] ||
                                      (c[2] = (t) => (o.value.label_ar = t)),
                                    rules: [a(z)(o.value.label_ar, a(l))],
                                    placeholder: a(l)(
                                      "placeholder_desc",
                                      "مثال: description",
                                    ),
                                    density: "compact",
                                    variant: "outlined",
                                    "hide-details": "auto",
                                  },
                                  null,
                                  8,
                                  ["modelValue", "rules", "placeholder"],
                                ),
                                p.value["label.ar"]
                                  ? (g(),
                                    w("span", ct, d(p.value["label.ar"]), 1))
                                  : n("v-if", !0),
                              ]),
                              e("div", ut, [
                                e(
                                  "label",
                                  _t,
                                  d(a(l)("label_en", "Label (English)")),
                                  1,
                                ),
                                V(
                                  Z,
                                  {
                                    modelValue: o.value.label_en,
                                    "onUpdate:modelValue":
                                      c[3] ||
                                      (c[3] = (t) => (o.value.label_en = t)),
                                    rules: [a(z)(o.value.label_en, a(l))],
                                    placeholder: a(l)(
                                      "placeholder_desc",
                                      "مثال: description",
                                    ),
                                    density: "compact",
                                    variant: "outlined",
                                    "hide-details": "auto",
                                    dir: "ltr",
                                  },
                                  null,
                                  8,
                                  ["modelValue", "rules", "placeholder"],
                                ),
                                p.value["label.en"]
                                  ? (g(),
                                    w("span", vt, d(p.value["label.en"]), 1))
                                  : n("v-if", !0),
                              ]),
                            ]),
                            n(
                              " Row 2: وصف مختصر (عربي) + Short description (English) ",
                            ),
                            e("div", pt, [
                              e("div", ht, [
                                e(
                                  "label",
                                  mt,
                                  d(
                                    a(l)(
                                      "short_description_ar",
                                      "وصف مختصر (عربي)",
                                    ),
                                  ),
                                  1,
                                ),
                                V(
                                  ee,
                                  {
                                    modelValue: o.value.short_description_ar,
                                    "onUpdate:modelValue":
                                      c[4] ||
                                      (c[4] = (t) =>
                                        (o.value.short_description_ar = t)),
                                    rows: "2",
                                    rules: [
                                      a(z)(o.value.short_description_ar, a(l)),
                                    ],
                                    placeholder: a(l)(
                                      "placeholder_desc",
                                      "مثال: description",
                                    ),
                                    density: "compact",
                                    variant: "outlined",
                                    "hide-details": "auto",
                                  },
                                  null,
                                  8,
                                  ["modelValue", "rules", "placeholder"],
                                ),
                              ]),
                              e("div", gt, [
                                e(
                                  "label",
                                  bt,
                                  d(
                                    a(l)(
                                      "short_description_en",
                                      "Short description (English)",
                                    ),
                                  ),
                                  1,
                                ),
                                V(
                                  ee,
                                  {
                                    modelValue: o.value.short_description_en,
                                    "onUpdate:modelValue":
                                      c[5] ||
                                      (c[5] = (t) =>
                                        (o.value.short_description_en = t)),
                                    rows: "2",
                                    rules: [
                                      a(z)(o.value.short_description_en, a(l)),
                                    ],
                                    placeholder: a(l)(
                                      "placeholder_desc",
                                      "مثال: description",
                                    ),
                                    density: "compact",
                                    variant: "outlined",
                                    "hide-details": "auto",
                                    dir: "ltr",
                                  },
                                  null,
                                  8,
                                  ["modelValue", "rules", "placeholder"],
                                ),
                              ]),
                            ]),
                            n(
                              " Row 3: الوصف (عربي) - Text Editor (QuillEditor) ",
                            ),
                            e("div", ft, [
                              e(
                                "label",
                                wt,
                                d(a(l)("description_ar", "الوصف (عربي)")),
                                1,
                              ),
                              e("div", yt, [
                                V(
                                  u,
                                  {
                                    content: o.value.description_ar,
                                    "onUpdate:content": [
                                      c[6] ||
                                        (c[6] = (t) =>
                                          (o.value.description_ar = t)),
                                      c[7] || (c[7] = (t) => B(t)),
                                    ],
                                    options: U.value,
                                    toolbar: "full",
                                    dir: "rtl",
                                    "content-type": "html",
                                  },
                                  null,
                                  8,
                                  ["content", "options"],
                                ),
                              ]),
                              p.value["description.ar"]
                                ? (g(),
                                  w(
                                    "span",
                                    Dt,
                                    d(p.value["description.ar"]),
                                    1,
                                  ))
                                : n("v-if", !0),
                            ]),
                            n(
                              " Row 4: Description (English) - Text Editor (QuillEditor) ",
                            ),
                            e("div", kt, [
                              e(
                                "label",
                                Vt,
                                d(
                                  a(l)(
                                    "description_en",
                                    "Description (English)",
                                  ),
                                ),
                                1,
                              ),
                              e("div", $t, [
                                V(
                                  u,
                                  {
                                    content: o.value.description_en,
                                    "onUpdate:content": [
                                      c[8] ||
                                        (c[8] = (t) =>
                                          (o.value.description_en = t)),
                                      c[9] || (c[9] = (t) => L(t)),
                                    ],
                                    options: U.value,
                                    toolbar: "full",
                                    dir: "ltr",
                                    "content-type": "html",
                                  },
                                  null,
                                  8,
                                  ["content", "options"],
                                ),
                              ]),
                              p.value["description.en"]
                                ? (g(),
                                  w(
                                    "span",
                                    Ct,
                                    d(p.value["description.en"]),
                                    1,
                                  ))
                                : n("v-if", !0),
                            ]),
                            n(" Row 5: المحتوى (عربي) + Content (English) "),
                            e("div", xt, [
                              e("div", St, [
                                e(
                                  "label",
                                  Et,
                                  d(a(l)("content_ar", "المحتوى (عربي)")),
                                  1,
                                ),
                                V(
                                  ee,
                                  {
                                    modelValue: o.value.content_ar,
                                    "onUpdate:modelValue":
                                      c[10] ||
                                      (c[10] = (t) => (o.value.content_ar = t)),
                                    rows: "3",
                                    rules: [a(z)(o.value.content_ar, a(l))],
                                    placeholder: a(l)(
                                      "placeholder_desc",
                                      "مثال: description",
                                    ),
                                    density: "compact",
                                    variant: "outlined",
                                    "hide-details": "auto",
                                  },
                                  null,
                                  8,
                                  ["modelValue", "rules", "placeholder"],
                                ),
                              ]),
                              e("div", Pt, [
                                e(
                                  "label",
                                  Tt,
                                  d(a(l)("content_en", "Content (English)")),
                                  1,
                                ),
                                V(
                                  ee,
                                  {
                                    modelValue: o.value.content_en,
                                    "onUpdate:modelValue":
                                      c[11] ||
                                      (c[11] = (t) => (o.value.content_en = t)),
                                    rows: "3",
                                    rules: [a(z)(o.value.content_en, a(l))],
                                    placeholder: a(l)(
                                      "placeholder_desc",
                                      "مثال: description",
                                    ),
                                    density: "compact",
                                    variant: "outlined",
                                    "hide-details": "auto",
                                    dir: "ltr",
                                  },
                                  null,
                                  8,
                                  ["modelValue", "rules", "placeholder"],
                                ),
                              ]),
                            ]),
                            n(" Row 6: Switch (عرض في الويب) (Node 1:32660) "),
                            e("div", Mt, [
                              e(
                                "label",
                                Ut,
                                d(a(l)("show_in_website", "عرض في الويب")),
                                1,
                              ),
                              e("label", Bt, [
                                e(
                                  "input",
                                  {
                                    id: "device-active-switch",
                                    type: "checkbox",
                                    checked: o.value.is_active === 1,
                                    onChange:
                                      c[12] ||
                                      (c[12] = (t) =>
                                        (o.value.is_active = t.target.checked
                                          ? 1
                                          : 0)),
                                  },
                                  null,
                                  40,
                                  At,
                                ),
                                It,
                              ]),
                            ]),
                          ]),
                          n(" Footer (Node 1:32664 / 35:464: height 60.5px) "),
                          e("div", Lt, [
                            e(
                              "button",
                              {
                                type: "button",
                                class: "ds-btn ds-btn--outline",
                                disabled: b.value,
                                onClick: _,
                              },
                              d(a(l)("cancel", "إلغاء")),
                              9,
                              Nt,
                            ),
                            e(
                              "button",
                              {
                                type: "submit",
                                class: "ds-btn ds-btn--primary",
                                disabled: b.value,
                              },
                              [
                                b.value
                                  ? (g(),
                                    te(De, {
                                      key: 0,
                                      indeterminate: "",
                                      size: "16",
                                      width: "2",
                                      class: "me-1",
                                    }))
                                  : n("v-if", !0),
                                e("span", null, d(a(l)("save", "حفظ")), 1),
                              ],
                              8,
                              Ft,
                            ),
                          ]),
                        ]),
                        _: 1,
                      },
                      8,
                      ["onSubmit"],
                    ),
                  ],
                  8,
                  Be,
                ),
              ]),
              _: 1,
            },
            8,
            ["model-value"],
          )
        );
      };
    },
  });
const Wt = de(jt, [
    ["__scopeId", "data-v-27214b75"],
    [
      "__file",
      "/home/runner/work/1/s/src/modules/websiteDevices/components/dialogs/DeviceAddEditDialog.vue",
    ],
  ]),
  se = (M) => (pe("data-v-4212d296"), (M = M()), he(), M),
  Ot = ["dir"],
  Rt = { class: "ds-dialog__header" },
  Ht = { class: "ds-dialog__title" },
  zt = ["aria-label"],
  Gt = se(() =>
    e(
      "svg",
      {
        width: "14",
        height: "14",
        viewBox: "0 0 14 14",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
      },
      [
        e("path", {
          d: "M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5",
          stroke: "currentColor",
          "stroke-width": "1.4",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
      ],
      -1,
    ),
  ),
  Jt = [Gt],
  qt = { class: "ds-dialog__body" },
  Qt = { class: "device-view-modal__bio-row" },
  Kt = { class: "device-view-modal__bio-info" },
  Xt = ["src"],
  Yt = { class: "device-view-modal__bio-texts" },
  Zt = { class: "device-view-modal__bio-title" },
  es = { key: 0, class: "device-view-modal__bio-subtitle", dir: "ltr" },
  ts = se(() => e("span", { class: "ds-pill__dot" }, null, -1)),
  ss = { key: 0, class: "ds-info device-view-modal__card" },
  as = { class: "ds-info__label" },
  is = { class: "ds-info__value", dir: "ltr" },
  ls = { key: 1, class: "ds-info device-view-modal__card" },
  os = { class: "ds-info__label" },
  ns = { class: "ds-info__value", dir: "ltr" },
  ds = { key: 2, class: "ds-info device-view-modal__card" },
  rs = { class: "ds-info__label" },
  cs = { key: 0, class: "device-view-modal__bilingual-box" },
  us = { class: "device-view-modal__bilingual-item" },
  _s = { class: "device-view-modal__sub-label" },
  vs = { class: "ds-info__value" },
  ps = { class: "device-view-modal__bilingual-item", dir: "ltr" },
  hs = se(() =>
    e("span", { class: "device-view-modal__sub-label" }, "English", -1),
  ),
  ms = { class: "ds-info__value" },
  gs = { class: "ds-info__value" },
  bs = { key: 3, class: "ds-info device-view-modal__card" },
  fs = { class: "ds-info__label" },
  ws = ["innerHTML"],
  ys = { key: 4, class: "ds-info device-view-modal__card", dir: "ltr" },
  Ds = { class: "ds-info__label" },
  ks = ["innerHTML"],
  Vs = { key: 5, class: "ds-info device-view-modal__card" },
  $s = { class: "ds-info__label" },
  Cs = { key: 0, class: "device-view-modal__bilingual-box" },
  xs = { class: "device-view-modal__bilingual-item" },
  Ss = { class: "device-view-modal__sub-label" },
  Es = { class: "ds-info__value" },
  Ps = { class: "device-view-modal__bilingual-item", dir: "ltr" },
  Ts = se(() =>
    e("span", { class: "device-view-modal__sub-label" }, "English", -1),
  ),
  Ms = { class: "ds-info__value" },
  Us = { class: "ds-info__value" },
  Bs = { key: 6, class: "ds-info device-view-modal__card" },
  As = { class: "ds-info__label" },
  Is = { class: "ds-info__value", dir: "ltr" },
  Ls = le({
    __name: "DeviceViewDialog",
    props: {
      isDialogVisible: { type: Boolean, required: !0 },
      deviceData: { type: [Object, null], required: !1, default: null },
    },
    emits: ["update:isDialogVisible"],
    setup(M, { emit: x }) {
      const m = M,
        { t: l, locale: G } = oe(),
        I = () => {
          x("update:isDialogVisible", !1);
        },
        b = (s, r) => {
          if (!s) return "";
          let _ = s;
          if (typeof s == "string") {
            const C = s.trim();
            if (
              (C.startsWith("{") && C.endsWith("}")) ||
              (C.startsWith("[") && C.endsWith("]"))
            )
              try {
                _ = JSON.parse(C);
              } catch {
                return r === "ar" ? s : "";
              }
            else return r === "ar" ? s : "";
          }
          return _ && typeof _ == "object"
            ? r === "ar"
              ? _.ar || (r === "ar" ? Object.values(_)[0] : "") || ""
              : _.en || ""
            : r === "ar"
              ? String(_ || "")
              : "";
        },
        F = P(() => {
          var s, r;
          return (
            ((s = m.deviceData) == null ? void 0 : s.device_image) ||
            ((r = m.deviceData) == null ? void 0 : r.image) ||
            ge
          );
        }),
        T = P(() => {
          var _, C, A;
          const s = (_ = m.deviceData) == null ? void 0 : _.translation,
            r =
              ((C = m.deviceData) == null ? void 0 : C.title) ||
              ((A = m.deviceData) == null ? void 0 : A.label);
          return (
            b(s == null ? void 0 : s.title, "ar") ||
            b(s == null ? void 0 : s.label, "ar") ||
            b(r, "ar") ||
            "-"
          );
        }),
        o = P(() => {
          var C, A, O;
          const s = (C = m.deviceData) == null ? void 0 : C.translation,
            r =
              ((A = m.deviceData) == null ? void 0 : A.title) ||
              ((O = m.deviceData) == null ? void 0 : O.label);
          return (
            b(s == null ? void 0 : s.title, "en") ||
            b(s == null ? void 0 : s.label, "en") ||
            b(r, "en") ||
            ""
          );
        }),
        f = P(() => {
          var r;
          const s = (r = m.deviceData) == null ? void 0 : r.slug;
          return typeof s == "object" && s !== null
            ? s.label || s.value || ""
            : s
              ? String(s)
              : "";
        }),
        $ = P(() => {
          var r, _;
          const s = (r = m.deviceData) == null ? void 0 : r.translation;
          return (
            b(s == null ? void 0 : s.short_description, "ar") ||
            b((_ = m.deviceData) == null ? void 0 : _.short_description, "ar")
          );
        }),
        E = P(() => {
          var r, _;
          const s = (r = m.deviceData) == null ? void 0 : r.translation;
          return (
            b(s == null ? void 0 : s.short_description, "en") ||
            b((_ = m.deviceData) == null ? void 0 : _.short_description, "en")
          );
        }),
        p = P(() => {
          var r, _;
          const s = (r = m.deviceData) == null ? void 0 : r.translation;
          return (
            b(s == null ? void 0 : s.description, "ar") ||
            b((_ = m.deviceData) == null ? void 0 : _.description, "ar")
          );
        }),
        U = P(() => {
          var r, _;
          const s = (r = m.deviceData) == null ? void 0 : r.translation;
          return (
            b(s == null ? void 0 : s.description, "en") ||
            b((_ = m.deviceData) == null ? void 0 : _.description, "en")
          );
        }),
        B = P(() => {
          var r, _;
          const s = (r = m.deviceData) == null ? void 0 : r.translation;
          return (
            b(s == null ? void 0 : s.content, "ar") ||
            b((_ = m.deviceData) == null ? void 0 : _.content, "ar")
          );
        }),
        L = P(() => {
          var r, _;
          const s = (r = m.deviceData) == null ? void 0 : r.translation;
          return (
            b(s == null ? void 0 : s.content, "en") ||
            b((_ = m.deviceData) == null ? void 0 : _.content, "en")
          );
        }),
        j = P(() => {
          var s;
          return (
            Number((s = m.deviceData) == null ? void 0 : s.is_active) === 1
          );
        }),
        W = P(() => {
          var r;
          const s = (r = m.deviceData) == null ? void 0 : r.created_at;
          if (!s) return "";
          try {
            const _ = new Date(s);
            if (isNaN(_.getTime())) return s;
            const C = _.getFullYear(),
              A = String(_.getMonth() + 1).padStart(2, "0"),
              O = String(_.getDate()).padStart(2, "0");
            return `${C}-${A}-${O}`;
          } catch {
            return s;
          }
        });
      return (s, r) => (
        g(),
        te(
          me,
          {
            "model-value": m.isDialogVisible,
            "max-width": "480",
            width: "100%",
            "scroll-strategy": "none",
            "onUpdate:modelValue":
              r[0] || (r[0] = (_) => x("update:isDialogVisible", _)),
          },
          {
            default: N(() => [
              s.deviceData
                ? (g(),
                  w(
                    "div",
                    {
                      key: 0,
                      class: "ds-dialog",
                      dir: a(G) === "ar" ? "rtl" : "ltr",
                    },
                    [
                      n(" Header (Fixed at top) "),
                      e("div", Rt, [
                        e(
                          "h3",
                          Ht,
                          d(a(l)("device_details", "تفاصيل الجهاز")),
                          1,
                        ),
                        e(
                          "button",
                          {
                            type: "button",
                            class: "ds-dialog__close",
                            "aria-label": a(l)("close"),
                            onClick: I,
                          },
                          Jt,
                          8,
                          zt,
                        ),
                      ]),
                      n(" Scrollable Body (Guaranteed Smooth Scrolling) "),
                      e("div", qt, [
                        n(" Top Device Bio Row (Matching Applications) "),
                        e("div", Qt, [
                          e("div", Kt, [
                            e(
                              "img",
                              {
                                src: F.value,
                                alt: "device-img",
                                class: "device-view-modal__avatar",
                              },
                              null,
                              8,
                              Xt,
                            ),
                            e("div", Yt, [
                              e("span", Zt, d(T.value), 1),
                              o.value
                                ? (g(), w("span", es, d(o.value), 1))
                                : n("v-if", !0),
                            ]),
                          ]),
                          n(" Status Badge "),
                          e(
                            "div",
                            {
                              class: ne([
                                "ds-pill",
                                j.value
                                  ? "ds-pill--success"
                                  : "ds-pill--destructive",
                              ]),
                            },
                            [
                              ts,
                              e(
                                "span",
                                null,
                                d(
                                  j.value
                                    ? a(l)("active", "نشط")
                                    : a(l)("inactive", "غير نشط"),
                                ),
                                1,
                              ),
                            ],
                            2,
                          ),
                        ]),
                        n(" Detail Card: معرف الجهاز (Device ID) "),
                        s.deviceData.id
                          ? (g(),
                            w("div", ss, [
                              e(
                                "span",
                                as,
                                d(a(l)("identifier_code", "معرف الجهاز")),
                                1,
                              ),
                              e("span", is, " #" + d(s.deviceData.id), 1),
                            ]))
                          : n("v-if", !0),
                        n(" Detail Card: الرابط (Slug) "),
                        f.value
                          ? (g(),
                            w("div", ls, [
                              e("span", os, d(a(l)("link", "الرابط")), 1),
                              e(
                                "span",
                                ns,
                                d(
                                  f.value.startsWith("/")
                                    ? f.value
                                    : `/devices/${f.value}`,
                                ),
                                1,
                              ),
                            ]))
                          : n("v-if", !0),
                        n(
                          " Detail Card: الوصف المختصر (Short Description - Bilingual) ",
                        ),
                        $.value || E.value
                          ? (g(),
                            w("div", ds, [
                              e(
                                "span",
                                rs,
                                d(a(l)("short_description", "الوصف المختصر")),
                                1,
                              ),
                              n(" If both Arabic & English exist "),
                              $.value && E.value
                                ? (g(),
                                  w("div", cs, [
                                    e("div", us, [
                                      e(
                                        "span",
                                        _s,
                                        d(a(l)("arabic", "عربي")),
                                        1,
                                      ),
                                      e("span", vs, d($.value), 1),
                                    ]),
                                    e("div", ps, [
                                      hs,
                                      e("span", ms, d(E.value), 1),
                                    ]),
                                  ]))
                                : (g(),
                                  w(
                                    ie,
                                    { key: 1 },
                                    [
                                      n(" Single value fallback "),
                                      e("span", gs, d($.value || E.value), 1),
                                    ],
                                    2112,
                                  )),
                            ]))
                          : n("v-if", !0),
                        n(
                          " Detail Card: الوصف الكامل بالعربي (Description AR - HTML) ",
                        ),
                        p.value
                          ? (g(),
                            w("div", bs, [
                              e(
                                "span",
                                fs,
                                d(
                                  U.value
                                    ? a(l)("description_ar", "الوصف (عربي)")
                                    : a(l)("description", "الوصف"),
                                ),
                                1,
                              ),
                              e(
                                "div",
                                {
                                  class:
                                    "ds-info__value device-view-modal__html-content",
                                  innerHTML: p.value,
                                },
                                null,
                                8,
                                ws,
                              ),
                            ]))
                          : n("v-if", !0),
                        n(" Detail Card: Description (English - HTML) "),
                        U.value
                          ? (g(),
                            w("div", ys, [
                              e(
                                "span",
                                Ds,
                                d(a(l)("description_en", "الوصف (إنجليزي)")),
                                1,
                              ),
                              e(
                                "div",
                                {
                                  class:
                                    "ds-info__value device-view-modal__html-content",
                                  innerHTML: U.value,
                                },
                                null,
                                8,
                                ks,
                              ),
                            ]))
                          : n("v-if", !0),
                        n(" Detail Card: المحتوى (Content - Bilingual) "),
                        B.value || L.value
                          ? (g(),
                            w("div", Vs, [
                              e("span", $s, d(a(l)("content", "المحتوى")), 1),
                              n(" If both Arabic & English exist "),
                              B.value && L.value
                                ? (g(),
                                  w("div", Cs, [
                                    e("div", xs, [
                                      e(
                                        "span",
                                        Ss,
                                        d(a(l)("arabic", "عربي")),
                                        1,
                                      ),
                                      e("span", Es, d(B.value), 1),
                                    ]),
                                    e("div", Ps, [
                                      Ts,
                                      e("span", Ms, d(L.value), 1),
                                    ]),
                                  ]))
                                : (g(),
                                  w(
                                    ie,
                                    { key: 1 },
                                    [
                                      n(" Single value fallback "),
                                      e("span", Us, d(B.value || L.value), 1),
                                    ],
                                    2112,
                                  )),
                            ]))
                          : n("v-if", !0),
                        n(" Detail Card: تاريخ الإنشاء (Created At) "),
                        W.value
                          ? (g(),
                            w("div", Bs, [
                              e(
                                "span",
                                As,
                                d(a(l)("created_at", "تاريخ الإنشاء")),
                                1,
                              ),
                              e("span", Is, d(W.value), 1),
                            ]))
                          : n("v-if", !0),
                      ]),
                    ],
                    8,
                    Ot,
                  ))
                : n("v-if", !0),
            ]),
            _: 1,
          },
          8,
          ["model-value"],
        )
      );
    },
  });
const Ns = de(Ls, [
    ["__scopeId", "data-v-4212d296"],
    [
      "__file",
      "/home/runner/work/1/s/src/modules/websiteDevices/components/dialogs/DeviceViewDialog.vue",
    ],
  ]),
  Fs = { class: "devices-page" },
  js = { class: "devices-table-wrapper" },
  Ws = { class: "devices-table-card" },
  Os = { class: "ds-empty" },
  Rs = { class: "ds-empty__icon" },
  Hs = { class: "ds-empty__title" },
  zs = { class: "ds-empty__hint" },
  Gs = { class: "devices-table__image-box" },
  Js = ["src"],
  qs = { class: "devices-table__title-cell" },
  Qs = ["title"],
  Ks = ["title"],
  Xs = { class: "devices-table__status-text" },
  Ys = e("span", { class: "devices-table__status-dot" }, null, -1),
  Zs = le({
    __name: "index",
    setup(M) {
      const { t: x } = oe(),
        m = Me(),
        l = [{ title: "home" }, { title: "website" }, { title: "devices" }],
        G = y(""),
        I = y(0),
        b = y(1),
        F = y([]),
        T = y(!0),
        o = y(!1),
        f = y({
          page: 1,
          itemsPerPage: 10,
          sortBy: [],
          groupBy: [],
          search: void 0,
        }),
        $ = y(!1),
        E = y(!1),
        p = y(null),
        U = y(!1),
        B = y(null),
        L = y(""),
        j = y(!1),
        W = P(() => [
          {
            title: x("image", "الصورة"),
            key: "device_image",
            sortable: !1,
            width: "20%",
          },
          {
            title: x("title", "العنوان"),
            key: "title",
            sortable: !1,
            width: "40%",
          },
          {
            title: x("status", "الحالة"),
            key: "is_active",
            sortable: !1,
            width: "25%",
          },
          {
            title: x("actions", "الإجراءات"),
            key: "actions",
            sortable: !1,
            width: "15%",
            align: "center",
          },
        ]),
        s = (t, v) => {
          if (!t) return "";
          let i = t;
          if (typeof t == "string") {
            const D = t.trim();
            if (
              (D.startsWith("{") && D.endsWith("}")) ||
              (D.startsWith("[") && D.endsWith("]"))
            )
              try {
                i = JSON.parse(D);
              } catch {
                return v === "ar" ? t : "";
              }
            else return v === "ar" ? t : "";
          }
          return i && typeof i == "object"
            ? i[v] ||
                (v === "ar" ? i.ar || Object.values(i)[0] || "" : i.en || "")
            : v === "ar"
              ? String(i || "")
              : "";
        },
        r = (t, v) => {
          var k, R, H;
          if (!t) return "";
          const i = t.translation || {},
            D =
              ((k = i.title) == null ? void 0 : k[v]) ||
              ((R = i.label) == null ? void 0 : R[v]) ||
              ((H = i.name) == null ? void 0 : H[v]) ||
              t.title ||
              t.label ||
              t.name;
          return s(D, v);
        },
        _ = async () => {
          var t, v, i, D, k, R;
          ((T.value = !0), (o.value = !0));
          try {
            const S =
              (i =
                (v = (
                  await m.fetchDevices({
                    search:
                      ((t = G.value) == null ? void 0 : t.trim()) || void 0,
                    page: f.value.page,
                    per_page: f.value.itemsPerPage,
                  })
                ).data) == null
                  ? void 0
                  : v.body) == null
                ? void 0
                : i.devices;
            ((F.value = (S == null ? void 0 : S.data) || []),
              (I.value =
                ((D = S == null ? void 0 : S.paginate) == null
                  ? void 0
                  : D.total) || 0),
              (b.value =
                ((k = S == null ? void 0 : S.paginate) == null
                  ? void 0
                  : k.last_page) || 1),
              (f.value.page =
                ((R = S == null ? void 0 : S.paginate) == null
                  ? void 0
                  : R.current_page) || 1));
          } catch (H) {
            (console.error("Fetch devices error", H),
              (F.value = []),
              (I.value = 0),
              (b.value = 1));
          } finally {
            ((T.value = !1), (o.value = !1));
          }
        },
        C = () => {
          ((f.value.page = 1), _());
        },
        A = (t) => {
          T.value || ((f.value.page = t), _());
        },
        O = () => {
          ((p.value = null), ($.value = !0));
        },
        ae = async (t) => {
          var i, D;
          ((p.value = t), ($.value = !0));
          const v = t.slug || t.id;
          if (v)
            try {
              const k = await m.fetchDevice(v);
              (D =
                (i = k == null ? void 0 : k.data) == null ? void 0 : i.body) !=
                null &&
                D.devices &&
                (p.value = k.data.body.devices);
            } catch (k) {
              console.warn("Could not fetch full device details", k);
            }
        },
        h = async (t) => {
          var i, D;
          ((p.value = t), (E.value = !0));
          const v = t.slug || t.id;
          if (v)
            try {
              const k = await m.fetchDevice(v);
              (D =
                (i = k == null ? void 0 : k.data) == null ? void 0 : i.body) !=
                null &&
                D.devices &&
                (p.value = k.data.body.devices);
            } catch (k) {
              console.warn("Could not fetch full device details", k);
            }
        },
        c = (t) => {
          ((B.value = t.slug || t.id),
            (L.value = r(t, "ar") || String(t.id)),
            (U.value = !0));
        },
        u = async () => {
          if (B.value) {
            j.value = !0;
            try {
              (await m.deleteDevice(B.value),
                (U.value = !1),
                (B.value = null),
                (L.value = ""),
                await _());
            } catch (t) {
              console.error("Delete device error", t);
            } finally {
              j.value = !1;
            }
          }
        };
      return (
        ke(() => {
          _();
        }),
        (t, v) => (
          g(),
          w("section", Fs, [
            n(" Breadcrumb & Header matching Managers Page structure "),
            V(Ve, {
              title: "devices",
              "breadcrumb-parent": "home",
              "breadcrumb-current": "devices",
              breadcrumbs: l,
              "btn-label": "add_device",
              onBtnClick: O,
            }),
            n(" Main Table Wrapper matching Managers (Admin) structure "),
            e("div", js, [
              e("div", Ws, [
                n(" Toolbar: count + search "),
                V(
                  $e,
                  {
                    modelValue: G.value,
                    "onUpdate:modelValue":
                      v[0] || (v[0] = (i) => (G.value = i)),
                    "search-placeholder": "search_device",
                    "total-count": I.value,
                    "count-label": "devices",
                    onSearch: C,
                  },
                  null,
                  8,
                  ["modelValue", "total-count"],
                ),
                n(" Loading Skeleton "),
                T.value
                  ? (g(),
                    te(
                      Ce,
                      { key: 0, headers: W.value, "row-count": 7 },
                      null,
                      8,
                      ["headers"],
                    ))
                  : (g(),
                    w(
                      ie,
                      { key: 1 },
                      [
                        n(" Data Table Server "),
                        V(
                          a(Ue),
                          {
                            "items-per-page": f.value.itemsPerPage,
                            "onUpdate:itemsPerPage":
                              v[2] ||
                              (v[2] = (i) => (f.value.itemsPerPage = i)),
                            page: f.value.page,
                            "onUpdate:page":
                              v[3] || (v[3] = (i) => (f.value.page = i)),
                            hover: "",
                            items: F.value,
                            "items-length": I.value,
                            headers: W.value,
                            class: "devices-data-table text-no-wrap rounded-0",
                            "onUpdate:options":
                              v[4] || (v[4] = (i) => (f.value = i)),
                          },
                          {
                            "no-data": N(() => [
                              e("div", Os, [
                                e("span", Rs, [
                                  V(xe, { icon: "mdi-devices", size: "24" }),
                                ]),
                                e(
                                  "p",
                                  Hs,
                                  d(
                                    a(x)("no_data_available", "لا يوجد بيانات"),
                                  ),
                                  1,
                                ),
                                e(
                                  "p",
                                  zs,
                                  d(
                                    a(x)(
                                      "table_empty_hint",
                                      "جرّب تعديل البحث أو أضف عنصرًا جديدًا",
                                    ),
                                  ),
                                  1,
                                ),
                              ]),
                            ]),
                            "item.device_image": N(({ item: i }) => [
                              e("div", Gs, [
                                e(
                                  "img",
                                  {
                                    src:
                                      i.raw.device_image ||
                                      i.raw.image ||
                                      a(ge),
                                    alt: "device-image",
                                    class: "devices-table__thumb",
                                  },
                                  null,
                                  8,
                                  Js,
                                ),
                              ]),
                            ]),
                            "item.title": N(({ item: i }) => [
                              e("div", qs, [
                                e(
                                  "span",
                                  {
                                    class: "devices-table__title-ar",
                                    title: r(i.raw, "ar"),
                                  },
                                  d(r(i.raw, "ar") || "-"),
                                  9,
                                  Qs,
                                ),
                                r(i.raw, "en") &&
                                r(i.raw, "en") !== r(i.raw, "ar")
                                  ? (g(),
                                    w(
                                      "span",
                                      {
                                        key: 0,
                                        class: "devices-table__title-en",
                                        dir: "ltr",
                                        title: r(i.raw, "en"),
                                      },
                                      d(r(i.raw, "en")),
                                      9,
                                      Ks,
                                    ))
                                  : n("v-if", !0),
                              ]),
                            ]),
                            "item.is_active": N(({ item: i }) => [
                              e(
                                "div",
                                {
                                  class: ne([
                                    "devices-table__status-badge",
                                    Number(i.raw.is_active) === 1
                                      ? "devices-table__status-badge--active"
                                      : "devices-table__status-badge--inactive",
                                  ]),
                                },
                                [
                                  e(
                                    "span",
                                    Xs,
                                    d(
                                      Number(i.raw.is_active) === 1
                                        ? a(x)("active", "نشط")
                                        : a(x)("inactive", "غير نشط"),
                                    ),
                                    1,
                                  ),
                                  Ys,
                                ],
                                2,
                              ),
                            ]),
                            "item.actions": N(({ item: i }) => [
                              V(
                                Se,
                                {
                                  "show-view": "",
                                  "show-edit": "",
                                  "show-delete": "",
                                  "onClick:view": (D) => h(i.raw),
                                  "onClick:edit": (D) => ae(i.raw),
                                  "onClick:delete": (D) => c(i.raw),
                                },
                                null,
                                8,
                                [
                                  "onClick:view",
                                  "onClick:edit",
                                  "onClick:delete",
                                ],
                              ),
                            ]),
                            bottom: N(() => [
                              V(
                                Ee,
                                {
                                  page: f.value.page,
                                  "onUpdate:page":
                                    v[1] || (v[1] = (i) => (f.value.page = i)),
                                  "items-per-page": f.value.itemsPerPage,
                                  "total-items": I.value,
                                  "total-pages": b.value,
                                  loading: o.value,
                                  onChange: A,
                                },
                                null,
                                8,
                                [
                                  "page",
                                  "items-per-page",
                                  "total-items",
                                  "total-pages",
                                  "loading",
                                ],
                              ),
                            ]),
                            _: 1,
                          },
                          8,
                          [
                            "items-per-page",
                            "page",
                            "items",
                            "items-length",
                            "headers",
                          ],
                        ),
                      ],
                      2112,
                    )),
              ]),
            ]),
            V(
              Wt,
              {
                "is-dialog-visible": $.value,
                "onUpdate:isDialogVisible":
                  v[5] || (v[5] = (i) => ($.value = i)),
                "device-data": p.value,
                onSuccess: _,
              },
              null,
              8,
              ["is-dialog-visible", "device-data"],
            ),
            n(" Show / View Dialog (Matching Applications) "),
            V(
              Ns,
              {
                "is-dialog-visible": E.value,
                "onUpdate:isDialogVisible":
                  v[6] || (v[6] = (i) => (E.value = i)),
                "device-data": p.value,
              },
              null,
              8,
              ["is-dialog-visible", "device-data"],
            ),
            n(" Delete Confirmation Dialog "),
            V(
              Pe,
              {
                "is-dialog-visible": U.value,
                "onUpdate:isDialogVisible":
                  v[7] || (v[7] = (i) => (U.value = i)),
                "manager-name": L.value,
                "is-loading": j.value,
                onConfirm: u,
              },
              null,
              8,
              ["is-dialog-visible", "manager-name", "is-loading"],
            ),
          ])
        )
      );
    },
  });
const Da = de(Zs, [
  [
    "__file",
    "/home/runner/work/1/s/src/modules/websiteDevices/pages/list/index.vue",
  ],
]);
export { Da as default };
