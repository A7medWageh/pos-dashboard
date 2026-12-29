import {
  d as te,
  l as i,
  J as ae,
  k as le,
  C as ne,
  L as oe,
  r as re,
  o as p,
  c as g,
  n as v,
  s as l,
  x as o,
  p as r,
  t as m,
  aw as se,
  b as I,
  a6 as z,
  V as ie,
  y as u,
  Q as ue,
  af as de,
  aH as pe,
  _ as me,
} from "./index-87b322fb.js";
import { d as ve } from "./devicesStore-62b44b52.js";
import { n as x } from "./toast-eeae9b3d.js";
import { d as ce } from "./newLogo-d59a1fc9.js";
import { c as O, V as fe } from "./VCard-fcea7cad.js";
import { V as _e } from "./VForm-4c39e3d1.js";
import { V as c, a as d } from "./VRow-03aeb044.js";
import { V as L } from "./VAvatar-cdc35700.js";
import { a as q } from "./VTextField-0a25674a.js";
import { V as ge } from "./VSwitch-bbdc031d.js";
import { V as C } from "./VTextarea-cda6f7d5.js";
import "./createSimpleFunctional-44052aae.js";
import "./form-55668c50.js";
import "./VSelectionControl-38cab5ae.js";
const be = { class: "device-form-page" },
  Ve = { style: { position: "relative", height: "50px" } },
  ye = { class: "d-flex flex-column justify-center gap-4" },
  he = { class: "d-flex flex-wrap gap-4" },
  we = { class: "d-none d-sm-block" },
  ke = { class: "mb-0 text-xs" },
  $e = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  De = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  Ue = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  Ee = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  qe = { style: { "margin-inline-start": "12px" }, class: "mt-5" },
  Ce = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  Se = { style: { "margin-inline-start": "12px" }, class: "mt-5" },
  Ae = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  M = 5,
  Ie = te({
    __name: "[id]",
    props: { isDrawerOpen: { type: Boolean, required: !0 } },
    emits: ["update:isDrawerOpen", "deviceData"],
    setup(xe, { emit: P }) {
      const B = i(),
        Q = ve(),
        G = ae(),
        H = le(),
        e = i({
          device_image: "",
          is_active: "",
          translation: {
            description: { ar: "", en: "" },
            title: { ar: "", en: "" },
            label: { ar: "", en: "" },
            short_description: { ar: "", en: "" },
            content: { ar: "", en: "" },
          },
        }),
        J = () => {
          Q.fetchDevice(G.params.id).then((t) => {
            const a = t.data.body.devices;
            (a.translation.label || (a.translation.label = { ar: "", en: "" }),
              a.translation.short_description ||
                (a.translation.short_description = { ar: "", en: "" }),
              a.translation.content ||
                (a.translation.content = { ar: "", en: "" }),
              (e.value = a));
          });
        },
        h = i(),
        w = i(),
        k = i(),
        $ = i(),
        D = i(),
        U = i(),
        _ = i({ title: void 0, image: void 0, category: { id: void 0 } }),
        T = i(!1),
        F = i(),
        { t: s } = ne(),
        S = i(),
        A = i(!1),
        W = M * 1024 * 1024,
        K = (t) => {
          const a = t.target.files[0];
          if (a.size > W) {
            ((_.value.image = "image_allowed_size"), (t.target.value = ""));
            return;
          }
          a && a.type.startsWith("image/")
            ? ((S.value = {
                file: t.target.files[0],
                src: URL.createObjectURL(t.target.files[0]),
              }),
              (A.value = !0),
              (_.value.image = void 0))
            : x(
                localStorage.getItem("lang") === "ar"
                  ? "يجب تحديد صورة من نوع png,jpg,gif"
                  : "Please select a image of type png,jpg,gif.",
                !1,
              );
        },
        f = (t, a) => (t && t.trim() !== "" ? !0 : a("This field is required")),
        X = async () => {
          var a, E, V, n, y, R, j;
          if (
            ((h.value = ""),
            (w.value = ""),
            (k.value = ""),
            ($.value = ""),
            (D.value = ""),
            (U.value = ""),
            ((a = e.value.translation.short_description.ar) != null &&
              a.trim()) ||
              (k.value = s("Description (AR) is required")),
            ((E = e.value.translation.short_description.en) != null &&
              E.trim()) ||
              ($.value = s("Description (EN) is required")),
            ((V = e.value.translation.content.ar) != null && V.trim()) ||
              (D.value = s("Description (AR) is required")),
            ((n = e.value.translation.content.en) != null && n.trim()) ||
              (U.value = s("Description (EN) is required")),
            ((y = e.value.translation.description.ar) != null && y.trim()) ||
              (h.value = s("Description (AR) is required")),
            ((R = e.value.translation.description.en) != null && R.trim()) ||
              (w.value = s("Description (EN) is required")),
            h.value || w.value || k.value || $.value || D.value || U.value)
          )
            return;
          const t = new FormData();
          (A.value && t.append("device_image", S.value.file),
            t.append("is_active", e.value.is_active),
            t.append("slug", e.value.translation.title.en),
            t.append("title[ar]", e.value.translation.title.ar),
            t.append("title[en]", e.value.translation.title.en),
            t.append("label[ar]", e.value.translation.label.ar),
            t.append("label[en]", e.value.translation.label.en),
            t.append(
              "short_description[ar]",
              e.value.translation.short_description.ar.trim(),
            ),
            t.append(
              "short_description[en]",
              e.value.translation.short_description.en.trim(),
            ),
            t.append("content[ar]", e.value.translation.content.ar.trim()),
            t.append("content[en]", e.value.translation.content.en.trim()),
            t.append("description[ar]", e.value.translation.description.ar),
            t.append("description[en]", e.value.translation.description.en),
            t.append("_method", "patch"),
            (j = F.value) == null ||
              j.validate().then(({ valid: ee }) => {
                ee &&
                  de({
                    method: "post",
                    url: `/devices/devices/${e.value.slug}`,
                    data: t,
                  })
                    .then((b) => {
                      (x(b.data.message, b.data.status),
                        setTimeout(() => {
                          H.push({ name: "websiteDevices-list" });
                        }, 1e3));
                    })
                    .catch((b) => {
                      (P("update:isDrawerOpen", !0),
                        x(b.response.data.message, b.response.data.status),
                        (_.value = b.response.data.body));
                    });
              }));
        },
        N = i({
          debug: "info",
          placeholder:
            localStorage.getItem("lang") === "ar"
              ? "اكتب الوصف  ..."
              : "Type  Description...",
          readOnly: !1,
          theme: "snow",
        }),
        Y = (t) => {
          e.value.translation.description.ar = t;
        },
        Z = (t) => {
          e.value.translation.description.en = t;
        };
      return (
        oe(() => {
          J();
        }),
        (t, a) => {
          const E = pe,
            V = re("QuillEditor");
          return (
            p(),
            g("section", be, [
              v("div", Ve, [l(E)]),
              l(
                fe,
                { flat: "" },
                {
                  default: o(() => [
                    l(O, null, {
                      default: o(() => [
                        r(" 👉 Form "),
                        l(
                          m(_e),
                          {
                            ref_key: "refForm",
                            ref: F,
                            modelValue: T.value,
                            "onUpdate:modelValue":
                              a[15] || (a[15] = (n) => (T.value = n)),
                            onSubmit: se(X, ["prevent"]),
                          },
                          {
                            default: o(() => [
                              l(c, null, {
                                default: o(() => [
                                  r(" Image "),
                                  l(
                                    O,
                                    { class: "d-flex" },
                                    {
                                      default: o(() => [
                                        r(" 👉 Avatar "),
                                        A.value
                                          ? (p(),
                                            I(
                                              L,
                                              {
                                                key: 0,
                                                rounded: "",
                                                size: "120",
                                                class: "me-5",
                                                image: S.value,
                                              },
                                              null,
                                              8,
                                              ["image"],
                                            ))
                                          : (p(),
                                            I(
                                              L,
                                              {
                                                key: 1,
                                                rounded: "",
                                                size: "120",
                                                class: "me-5",
                                                image: e.value.device_image
                                                  ? e.value.device_image
                                                  : m(ce),
                                              },
                                              null,
                                              8,
                                              ["image"],
                                            )),
                                        r(" 👉 Upload Photo "),
                                        v("form", ye, [
                                          v("div", he, [
                                            l(
                                              z,
                                              {
                                                color: "primary",
                                                onClick:
                                                  a[0] ||
                                                  (a[0] = (n) => {
                                                    var y;
                                                    return (y = B.value) == null
                                                      ? void 0
                                                      : y.click();
                                                  }),
                                              },
                                              {
                                                default: o(() => [
                                                  l(ie, {
                                                    icon: "mdi-cloud-upload-outline",
                                                    class: "d-sm-none",
                                                  }),
                                                  v(
                                                    "span",
                                                    we,
                                                    u(t.$t("upload_new_photo")),
                                                    1,
                                                  ),
                                                ]),
                                                _: 1,
                                              },
                                            ),
                                            v(
                                              "input",
                                              {
                                                ref_key: "refInputEl",
                                                ref: B,
                                                type: "file",
                                                name: "file",
                                                accept: ".jpeg,.png,.jpg,GIF",
                                                hidden: "",
                                                onChange:
                                                  a[1] || (a[1] = (n) => K(n)),
                                              },
                                              null,
                                              544,
                                            ),
                                          ]),
                                          v(
                                            "p",
                                            ke,
                                            u(t.$t("image_allowed")),
                                            1,
                                          ),
                                        ]),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              }),
                              _.value.image
                                ? (p(),
                                  I(
                                    c,
                                    {
                                      key: 0,
                                      style: { color: "var(--ds-destructive)" },
                                    },
                                    {
                                      default: o(() => [
                                        l(
                                          d,
                                          { cols: "12", md: "12" },
                                          {
                                            default: o(() => [
                                              v(
                                                "p",
                                                null,
                                                u(t.$t(_.value.image)) +
                                                  " " +
                                                  u(M) +
                                                  " MB",
                                                1,
                                              ),
                                            ]),
                                            _: 1,
                                          },
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                  ))
                                : r("v-if", !0),
                              l(c, null, {
                                default: o(() => [
                                  r(" 👉 Title ar "),
                                  l(
                                    d,
                                    { cols: "12", md: "4", sm: "12" },
                                    {
                                      default: o(() => [
                                        l(
                                          q,
                                          {
                                            modelValue:
                                              e.value.translation.title.ar,
                                            "onUpdate:modelValue":
                                              a[2] ||
                                              (a[2] = (n) =>
                                                (e.value.translation.title.ar =
                                                  n)),
                                            "error-messages": _.value.title,
                                            rules: [
                                              f(
                                                e.value.translation.title.ar,
                                                m(s),
                                              ),
                                            ],
                                            label: t.$t("title_ar"),
                                          },
                                          null,
                                          8,
                                          [
                                            "modelValue",
                                            "error-messages",
                                            "rules",
                                            "label",
                                          ],
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                  r(" 👉 Title en "),
                                  l(
                                    d,
                                    { cols: "12", md: "4", sm: "12" },
                                    {
                                      default: o(() => [
                                        l(
                                          q,
                                          {
                                            modelValue:
                                              e.value.translation.title.en,
                                            "onUpdate:modelValue":
                                              a[3] ||
                                              (a[3] = (n) =>
                                                (e.value.translation.title.en =
                                                  n)),
                                            "error-messages": _.value.title,
                                            rules: [
                                              f(
                                                e.value.translation.title.en,
                                                m(s),
                                              ),
                                            ],
                                            label: t.$t("title_en"),
                                          },
                                          null,
                                          8,
                                          [
                                            "modelValue",
                                            "error-messages",
                                            "rules",
                                            "label",
                                          ],
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                  l(
                                    d,
                                    { cols: "12", md: "4", sm: "12" },
                                    {
                                      default: o(() => [
                                        l(
                                          ge,
                                          {
                                            modelValue: e.value.is_active,
                                            "onUpdate:modelValue":
                                              a[4] ||
                                              (a[4] = (n) =>
                                                (e.value.is_active = n)),
                                            label: t.$t("show_in_website"),
                                            "true-value": 1,
                                            "false-value": 0,
                                          },
                                          null,
                                          8,
                                          ["modelValue", "label"],
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              }),
                              l(c, null, {
                                default: o(() => [
                                  l(
                                    d,
                                    { cols: "12", md: "6", sm: "12" },
                                    {
                                      default: o(() => [
                                        l(
                                          q,
                                          {
                                            modelValue:
                                              e.value.translation.label.ar,
                                            "onUpdate:modelValue":
                                              a[5] ||
                                              (a[5] = (n) =>
                                                (e.value.translation.label.ar =
                                                  n)),
                                            rules: [
                                              f(
                                                e.value.translation.label.ar,
                                                m(s),
                                              ),
                                            ],
                                            label: t.$t("label_ar"),
                                          },
                                          null,
                                          8,
                                          ["modelValue", "rules", "label"],
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                  l(
                                    d,
                                    { cols: "12", md: "6", sm: "12" },
                                    {
                                      default: o(() => [
                                        l(
                                          q,
                                          {
                                            modelValue:
                                              e.value.translation.label.en,
                                            "onUpdate:modelValue":
                                              a[6] ||
                                              (a[6] = (n) =>
                                                (e.value.translation.label.en =
                                                  n)),
                                            rules: [
                                              f(
                                                e.value.translation.label.en,
                                                m(s),
                                              ),
                                            ],
                                            label: t.$t("label_en"),
                                          },
                                          null,
                                          8,
                                          ["modelValue", "rules", "label"],
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              }),
                              l(c, null, {
                                default: o(() => [
                                  l(
                                    d,
                                    { cols: "12", md: "6" },
                                    {
                                      default: o(() => [
                                        l(
                                          C,
                                          {
                                            modelValue:
                                              e.value.translation
                                                .short_description.ar,
                                            "onUpdate:modelValue":
                                              a[7] ||
                                              (a[7] = (n) =>
                                                (e.value.translation.short_description.ar =
                                                  n)),
                                            rules: [
                                              f(
                                                e.value.translation
                                                  .short_description.ar,
                                                m(s),
                                              ),
                                            ],
                                            label: t.$t("short_description_ar"),
                                            rows: "3",
                                            "auto-grow": "",
                                          },
                                          null,
                                          8,
                                          ["modelValue", "rules", "label"],
                                        ),
                                        k.value
                                          ? (p(),
                                            g(
                                              "p",
                                              $e,
                                              u(t.$t("field_required")),
                                              1,
                                            ))
                                          : r("v-if", !0),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                  l(
                                    d,
                                    { cols: "12", md: "6" },
                                    {
                                      default: o(() => [
                                        l(
                                          C,
                                          {
                                            modelValue:
                                              e.value.translation
                                                .short_description.en,
                                            "onUpdate:modelValue":
                                              a[8] ||
                                              (a[8] = (n) =>
                                                (e.value.translation.short_description.en =
                                                  n)),
                                            rules: [
                                              f(
                                                e.value.translation
                                                  .short_description.en,
                                                m(s),
                                              ),
                                            ],
                                            label: t.$t("short_description_en"),
                                            rows: "3",
                                            "auto-grow": "",
                                          },
                                          null,
                                          8,
                                          ["modelValue", "rules", "label"],
                                        ),
                                        $.value
                                          ? (p(),
                                            g(
                                              "p",
                                              De,
                                              u(t.$t("field_required")),
                                              1,
                                            ))
                                          : r("v-if", !0),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              }),
                              l(c, null, {
                                default: o(() => [
                                  l(
                                    d,
                                    { cols: "12", md: "6" },
                                    {
                                      default: o(() => [
                                        l(
                                          C,
                                          {
                                            modelValue:
                                              e.value.translation.content.ar,
                                            "onUpdate:modelValue":
                                              a[9] ||
                                              (a[9] = (n) =>
                                                (e.value.translation.content.ar =
                                                  n)),
                                            rules: [
                                              f(
                                                e.value.translation.content.ar,
                                                m(s),
                                              ),
                                            ],
                                            label: t.$t("content_ar"),
                                            rows: "4",
                                            "auto-grow": "",
                                          },
                                          null,
                                          8,
                                          ["modelValue", "rules", "label"],
                                        ),
                                        D.value
                                          ? (p(),
                                            g(
                                              "p",
                                              Ue,
                                              u(t.$t("field_required")),
                                              1,
                                            ))
                                          : r("v-if", !0),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                  l(
                                    d,
                                    { cols: "12", md: "6" },
                                    {
                                      default: o(() => [
                                        l(
                                          C,
                                          {
                                            modelValue:
                                              e.value.translation.content.en,
                                            "onUpdate:modelValue":
                                              a[10] ||
                                              (a[10] = (n) =>
                                                (e.value.translation.content.en =
                                                  n)),
                                            rules: [
                                              f(
                                                e.value.translation.content.en,
                                                m(s),
                                              ),
                                            ],
                                            label: t.$t("content_en"),
                                            rows: "4",
                                            "auto-grow": "",
                                          },
                                          null,
                                          8,
                                          ["modelValue", "rules", "label"],
                                        ),
                                        U.value
                                          ? (p(),
                                            g(
                                              "p",
                                              Ee,
                                              u(t.$t("field_required")),
                                              1,
                                            ))
                                          : r("v-if", !0),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              }),
                              r(" Editor Ar "),
                              l(
                                c,
                                {
                                  style: {
                                    position: "relative",
                                    width: "100%",
                                    height: "100%",
                                  },
                                },
                                {
                                  default: o(() => [
                                    v(
                                      "label",
                                      qe,
                                      u(t.$t("description_ar")),
                                      1,
                                    ),
                                    l(
                                      d,
                                      {
                                        cols: "12",
                                        md: "12",
                                        style: { height: "100%" },
                                      },
                                      {
                                        default: o(() => [
                                          l(
                                            V,
                                            {
                                              content:
                                                e.value.translation.description
                                                  .ar,
                                              "onUpdate:content": [
                                                a[11] ||
                                                  (a[11] = (n) =>
                                                    (e.value.translation.description.ar =
                                                      n)),
                                                a[12] || (a[12] = (n) => Y(n)),
                                              ],
                                              options: N.value,
                                              toolbar: "full",
                                              dir: "ltr",
                                              "content-type": "html",
                                            },
                                            null,
                                            8,
                                            ["content", "options"],
                                          ),
                                          h.value
                                            ? (p(),
                                              g(
                                                "p",
                                                Ce,
                                                u(t.$t("field_required")),
                                                1,
                                              ))
                                            : r("v-if", !0),
                                        ]),
                                        _: 1,
                                      },
                                    ),
                                  ]),
                                  _: 1,
                                },
                              ),
                              r(" Editor En "),
                              l(
                                c,
                                {
                                  style: {
                                    position: "relative",
                                    width: "100%",
                                    height: "100%",
                                  },
                                },
                                {
                                  default: o(() => [
                                    v(
                                      "label",
                                      Se,
                                      u(t.$t("description_en")),
                                      1,
                                    ),
                                    l(
                                      d,
                                      {
                                        cols: "12",
                                        md: "12",
                                        style: { height: "100%" },
                                      },
                                      {
                                        default: o(() => [
                                          l(
                                            V,
                                            {
                                              content:
                                                e.value.translation.description
                                                  .en,
                                              "onUpdate:content": [
                                                a[13] ||
                                                  (a[13] = (n) =>
                                                    (e.value.translation.description.en =
                                                      n)),
                                                a[14] || (a[14] = (n) => Z(n)),
                                              ],
                                              options: N.value,
                                              toolbar: "full",
                                              dir: "ltr",
                                              "content-type": "html",
                                            },
                                            null,
                                            8,
                                            ["content", "options"],
                                          ),
                                          w.value
                                            ? (p(),
                                              g(
                                                "p",
                                                Ae,
                                                u(t.$t("field_required")),
                                                1,
                                              ))
                                            : r("v-if", !0),
                                        ]),
                                        _: 1,
                                      },
                                    ),
                                  ]),
                                  _: 1,
                                },
                              ),
                              l(c, null, {
                                default: o(() => [
                                  r(" 👉 Submit and Cancel "),
                                  l(
                                    d,
                                    {
                                      cols: "12",
                                      md: "12",
                                      style: {
                                        display: "flex",
                                        "justify-content": "center",
                                      },
                                    },
                                    {
                                      default: o(() => [
                                        l(
                                          z,
                                          { type: "submit", class: "me-3" },
                                          {
                                            default: o(() => [
                                              ue(u(t.$t("edit")), 1),
                                            ]),
                                            _: 1,
                                          },
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              }),
                            ]),
                            _: 1,
                          },
                          8,
                          ["modelValue", "onSubmit"],
                        ),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
              ),
            ])
          );
        }
      );
    },
  });
const Je = me(Ie, [
  [
    "__file",
    "/home/runner/work/1/s/src/modules/websiteDevices/pages/view/EditingDevice/[id].vue",
  ],
]);
export { Je as default };
