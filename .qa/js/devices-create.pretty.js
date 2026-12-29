import {
  d as ae,
  l as u,
  J as le,
  k as ne,
  C as oe,
  r as re,
  o as m,
  c as _,
  n as c,
  s as l,
  x as o,
  p as i,
  t as r,
  aw as ie,
  b as T,
  a6 as L,
  V as se,
  y as d,
  Q as ue,
  af as de,
  I as pe,
  aH as me,
  _ as ve,
} from "./index-87b322fb.js";
import { n as B } from "./toast-eeae9b3d.js";
import { u as ce } from "./convertUrlToFile-3da734de.js";
import { d as G } from "./newLogo-d59a1fc9.js";
import { r as v } from "./validators-b14f90e1.js";
import { c as H, V as fe } from "./VCard-fcea7cad.js";
import { V as ge } from "./VForm-4c39e3d1.js";
import { V as f, a as p } from "./VRow-03aeb044.js";
import { V as J } from "./VAvatar-cdc35700.js";
import { a as I } from "./VTextField-0a25674a.js";
import { V as _e } from "./VSwitch-bbdc031d.js";
import { V as A } from "./VTextarea-cda6f7d5.js";
import "./createSimpleFunctional-44052aae.js";
import "./form-55668c50.js";
import "./VSelectionControl-38cab5ae.js";
const be = { class: "device-form-page" },
  Ve = { style: { position: "relative", height: "50px" } },
  ye = { class: "d-flex flex-column justify-center gap-4" },
  he = { class: "d-flex flex-wrap gap-4" },
  we = { class: "d-none d-sm-block" },
  ke = { class: "mb-0 text-xs" },
  De = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  $e = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  Ue = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  qe = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  Ce = { style: { "margin-inline-start": "12px" }, class: "mt-5" },
  Ee = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  Ie = { style: { "margin-inline-start": "12px" }, class: "mt-5" },
  Ae = {
    key: 0,
    style: { color: "rgb(var(--v-theme-error))", "padding-block-start": "5px" },
  },
  W = 5,
  Se = ae({
    __name: "CreatingDevice",
    props: { isDrawerOpen: { type: Boolean, required: !0 } },
    emits: ["update:isDrawerOpen", "deviceData"],
    setup(xe, { emit: S }) {
      const F = u(),
        N = le(),
        K = ne(),
        e = u({
          image: "",
          is_active: 1,
          translation: {
            description: { ar: "", en: "" },
            title: { ar: "", en: "" },
            label: { ar: "", en: "" },
            short_description: { ar: "", en: "" },
            content: { ar: "", en: "" },
          },
        }),
        b = u({ title: void 0, description: void 0, image: void 0 }),
        h = u(),
        w = u(),
        k = u(),
        D = u(),
        $ = u(),
        U = u(),
        j = u(!1),
        q = u(),
        { t: s } = oe(),
        C = u(),
        x = u(!1),
        X = W * 1024 * 1024,
        Y = (t) => {
          const a = t.target.files[0];
          if (a.size > X) {
            ((b.value.image = "image_allowed_size"), (t.target.value = ""));
            return;
          }
          a && a.type.startsWith("image/")
            ? ((C.value = {
                file: t.target.files[0],
                src: URL.createObjectURL(t.target.files[0]),
              }),
              (x.value = !0),
              (b.value.image = void 0))
            : B(
                localStorage.getItem("lang") === "ar"
                  ? "يجب تحديد صورة من نوع png,jpg,gif"
                  : "Please select a image of type png,jpg,gif.",
                !1,
              );
        },
        Z = async () => {
          var E, V, n, y, R, z, P;
          if (
            ((h.value = ""),
            (w.value = ""),
            (k.value = ""),
            (D.value = ""),
            ($.value = ""),
            (U.value = ""),
            ((E = e.value.translation.short_description.ar) != null &&
              E.trim()) ||
              (k.value = s("Description (AR) is required")),
            ((V = e.value.translation.short_description.en) != null &&
              V.trim()) ||
              (D.value = s("Description (EN) is required")),
            ((n = e.value.translation.content.ar) != null && n.trim()) ||
              ($.value = s("Description (AR) is required")),
            ((y = e.value.translation.content.en) != null && y.trim()) ||
              (U.value = s("Description (EN) is required")),
            ((R = e.value.translation.description.ar) != null && R.trim()) ||
              (h.value = s("Description (AR) is required")),
            ((z = e.value.translation.description.en) != null && z.trim()) ||
              (w.value = s("Description (EN) is required")),
            h.value || w.value || k.value || D.value || $.value || U.value)
          )
            return;
          const t = new FormData();
          if (x.value) C.value.file && t.append("device_image", C.value.file);
          else {
            const g = await ce(G, "defaultImage.png", "image/png");
            t.append("device_image", g);
          }
          (t.append("is_active", e.value.is_active),
            t.append("title[ar]", e.value.translation.title.ar),
            t.append("title[en]", e.value.translation.title.en),
            t.append("label[ar]", e.value.translation.label.ar),
            t.append("label[en]", e.value.translation.label.en),
            t.append(
              "description[ar]",
              e.value.translation.description.ar.trim(),
            ),
            t.append(
              "description[en]",
              e.value.translation.description.en.trim(),
            ),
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
            t.append("slug", e.value.translation.title.en));
          const a = await ((P = q.value) == null ? void 0 : P.validate());
          if (a != null && a.valid)
            try {
              const g = await de.post("/devices/devices", t);
              (B(g.data.message, g.data.status),
                S("update:isDrawerOpen", !1),
                S("deviceData", !0),
                pe(() => {
                  var M, Q;
                  ((M = q.value) == null || M.reset(),
                    (Q = q.value) == null || Q.resetValidation(),
                    (b.value = {}));
                }),
                setTimeout(() => {
                  K.push(
                    N.query.to ? String(N.query.to) : "/websiteDevices/list",
                  );
                }, 1e3));
            } catch (g) {
              (S("update:isDrawerOpen", !0),
                B(g.response.data.message, g.response.data.status),
                (b.value = g.response.data.body));
            }
        },
        O = u({
          debug: "info",
          placeholder:
            localStorage.getItem("lang") === "ar"
              ? "اكتب الوصف  ..."
              : "Type  Description...",
          readOnly: !1,
          theme: "snow",
        }),
        ee = (t) => {
          e.value.translation.description.en = t;
        },
        te = (t) => {
          e.value.translation.description.ar = t;
        };
      return (t, a) => {
        const E = me,
          V = re("QuillEditor");
        return (
          m(),
          _("section", be, [
            c("div", Ve, [l(E)]),
            l(
              fe,
              { flat: "" },
              {
                default: o(() => [
                  l(H, null, {
                    default: o(() => [
                      i(" 👉 Form "),
                      l(
                        r(ge),
                        {
                          ref_key: "refForm",
                          ref: q,
                          modelValue: j.value,
                          "onUpdate:modelValue":
                            a[15] || (a[15] = (n) => (j.value = n)),
                          onSubmit: ie(Z, ["prevent"]),
                        },
                        {
                          default: o(() => [
                            l(f, null, {
                              default: o(() => [
                                i(" Image "),
                                l(
                                  H,
                                  { class: "d-flex" },
                                  {
                                    default: o(() => [
                                      i(" 👉 Avatar "),
                                      x.value
                                        ? (m(),
                                          T(
                                            J,
                                            {
                                              key: 0,
                                              rounded: "",
                                              size: "120",
                                              class: "me-5",
                                              image: C.value,
                                            },
                                            null,
                                            8,
                                            ["image"],
                                          ))
                                        : (m(),
                                          T(
                                            J,
                                            {
                                              key: 1,
                                              rounded: "",
                                              size: "120",
                                              class: "me-5",
                                              image: e.value.image
                                                ? e.value.image
                                                : r(G),
                                            },
                                            null,
                                            8,
                                            ["image"],
                                          )),
                                      i(" 👉 Upload Photo "),
                                      c("form", ye, [
                                        c("div", he, [
                                          l(
                                            L,
                                            {
                                              color: "primary",
                                              onClick:
                                                a[0] ||
                                                (a[0] = (n) => {
                                                  var y;
                                                  return (y = F.value) == null
                                                    ? void 0
                                                    : y.click();
                                                }),
                                            },
                                            {
                                              default: o(() => [
                                                l(se, {
                                                  icon: "mdi-cloud-upload-outline",
                                                  class: "d-sm-none",
                                                }),
                                                c(
                                                  "span",
                                                  we,
                                                  d(t.$t("upload_new_photo")),
                                                  1,
                                                ),
                                              ]),
                                              _: 1,
                                            },
                                          ),
                                          c(
                                            "input",
                                            {
                                              ref_key: "refInputEl",
                                              ref: F,
                                              type: "file",
                                              name: "file",
                                              accept: ".jpeg,.png,.jpg,GIF",
                                              hidden: "",
                                              onChange:
                                                a[1] || (a[1] = (n) => Y(n)),
                                            },
                                            null,
                                            544,
                                          ),
                                        ]),
                                        c("p", ke, d(t.$t("image_allowed")), 1),
                                      ]),
                                    ]),
                                    _: 1,
                                  },
                                ),
                              ]),
                              _: 1,
                            }),
                            b.value.image
                              ? (m(),
                                T(
                                  f,
                                  {
                                    key: 0,
                                    style: { color: "var(--ds-destructive)" },
                                  },
                                  {
                                    default: o(() => [
                                      l(
                                        p,
                                        { cols: "12", md: "12" },
                                        {
                                          default: o(() => [
                                            c(
                                              "p",
                                              null,
                                              d(t.$t(b.value.image)) +
                                                " " +
                                                d(W) +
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
                              : i("v-if", !0),
                            l(f, null, {
                              default: o(() => [
                                i(" 👉 Title ar "),
                                l(
                                  p,
                                  { cols: "12", md: "4", sm: "12" },
                                  {
                                    default: o(() => [
                                      l(
                                        I,
                                        {
                                          modelValue:
                                            e.value.translation.title.ar,
                                          "onUpdate:modelValue":
                                            a[2] ||
                                            (a[2] = (n) =>
                                              (e.value.translation.title.ar =
                                                n)),
                                          rules: [
                                            r(v)(
                                              e.value.translation.title.ar,
                                              r(s),
                                            ),
                                          ],
                                          label: t.$t("title_ar"),
                                        },
                                        null,
                                        8,
                                        ["modelValue", "rules", "label"],
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                ),
                                i(" 👉 Title en "),
                                l(
                                  p,
                                  { cols: "12", md: "4", sm: "12" },
                                  {
                                    default: o(() => [
                                      l(
                                        I,
                                        {
                                          modelValue:
                                            e.value.translation.title.en,
                                          "onUpdate:modelValue":
                                            a[3] ||
                                            (a[3] = (n) =>
                                              (e.value.translation.title.en =
                                                n)),
                                          rules: [
                                            r(v)(
                                              e.value.translation.title.en,
                                              r(s),
                                            ),
                                          ],
                                          label: t.$t("title_en"),
                                        },
                                        null,
                                        8,
                                        ["modelValue", "rules", "label"],
                                      ),
                                    ]),
                                    _: 1,
                                  },
                                ),
                                i(" status "),
                                l(
                                  p,
                                  { cols: "12", md: "4", sm: "12" },
                                  {
                                    default: o(() => [
                                      l(
                                        _e,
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
                            l(f, null, {
                              default: o(() => [
                                l(
                                  p,
                                  { cols: "12", md: "6", sm: "12" },
                                  {
                                    default: o(() => [
                                      l(
                                        I,
                                        {
                                          modelValue:
                                            e.value.translation.label.ar,
                                          "onUpdate:modelValue":
                                            a[5] ||
                                            (a[5] = (n) =>
                                              (e.value.translation.label.ar =
                                                n)),
                                          rules: [
                                            r(v)(
                                              e.value.translation.label.ar,
                                              r(s),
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
                                  p,
                                  { cols: "12", md: "6", sm: "12" },
                                  {
                                    default: o(() => [
                                      l(
                                        I,
                                        {
                                          modelValue:
                                            e.value.translation.label.en,
                                          "onUpdate:modelValue":
                                            a[6] ||
                                            (a[6] = (n) =>
                                              (e.value.translation.label.en =
                                                n)),
                                          rules: [
                                            r(v)(
                                              e.value.translation.label.en,
                                              r(s),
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
                            l(f, null, {
                              default: o(() => [
                                l(
                                  p,
                                  { cols: "12", md: "6" },
                                  {
                                    default: o(() => [
                                      l(
                                        A,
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
                                            r(v)(
                                              e.value.translation
                                                .short_description.ar,
                                              r(s),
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
                                        ? (m(),
                                          _(
                                            "p",
                                            De,
                                            d(t.$t("field_required")),
                                            1,
                                          ))
                                        : i("v-if", !0),
                                    ]),
                                    _: 1,
                                  },
                                ),
                                l(
                                  p,
                                  { cols: "12", md: "6" },
                                  {
                                    default: o(() => [
                                      l(
                                        A,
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
                                            r(v)(
                                              e.value.translation
                                                .short_description.en,
                                              r(s),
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
                                      D.value
                                        ? (m(),
                                          _(
                                            "p",
                                            $e,
                                            d(t.$t("field_required")),
                                            1,
                                          ))
                                        : i("v-if", !0),
                                    ]),
                                    _: 1,
                                  },
                                ),
                              ]),
                              _: 1,
                            }),
                            l(f, null, {
                              default: o(() => [
                                l(
                                  p,
                                  { cols: "12", md: "6" },
                                  {
                                    default: o(() => [
                                      l(
                                        A,
                                        {
                                          modelValue:
                                            e.value.translation.content.ar,
                                          "onUpdate:modelValue":
                                            a[9] ||
                                            (a[9] = (n) =>
                                              (e.value.translation.content.ar =
                                                n)),
                                          rules: [
                                            r(v)(
                                              e.value.translation.content.ar,
                                              r(s),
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
                                      $.value
                                        ? (m(),
                                          _(
                                            "p",
                                            Ue,
                                            d(t.$t("field_required")),
                                            1,
                                          ))
                                        : i("v-if", !0),
                                    ]),
                                    _: 1,
                                  },
                                ),
                                l(
                                  p,
                                  { cols: "12", md: "6" },
                                  {
                                    default: o(() => [
                                      l(
                                        A,
                                        {
                                          modelValue:
                                            e.value.translation.content.en,
                                          "onUpdate:modelValue":
                                            a[10] ||
                                            (a[10] = (n) =>
                                              (e.value.translation.content.en =
                                                n)),
                                          rules: [
                                            r(v)(
                                              e.value.translation.content.en,
                                              r(s),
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
                                        ? (m(),
                                          _(
                                            "p",
                                            qe,
                                            d(t.$t("field_required")),
                                            1,
                                          ))
                                        : i("v-if", !0),
                                    ]),
                                    _: 1,
                                  },
                                ),
                              ]),
                              _: 1,
                            }),
                            i(" Editor Ar "),
                            l(
                              f,
                              {
                                style: {
                                  position: "relative",
                                  width: "100%",
                                  height: "100%",
                                },
                              },
                              {
                                default: o(() => [
                                  c("label", Ce, d(t.$t("description_ar")), 1),
                                  l(
                                    p,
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
                                              a[12] || (a[12] = (n) => te(n)),
                                            ],
                                            options: O.value,
                                            rules: [
                                              r(v)(
                                                e.value.translation.description
                                                  .ar,
                                                r(s),
                                              ),
                                            ],
                                            toolbar: "full",
                                            dir: "ltr",
                                            "content-type": "html",
                                          },
                                          null,
                                          8,
                                          ["content", "options", "rules"],
                                        ),
                                        h.value
                                          ? (m(),
                                            _(
                                              "p",
                                              Ee,
                                              d(t.$t("field_required")),
                                              1,
                                            ))
                                          : i("v-if", !0),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              },
                            ),
                            i(" Editor En "),
                            l(
                              f,
                              {
                                style: {
                                  position: "relative",
                                  width: "100%",
                                  height: "100%",
                                },
                              },
                              {
                                default: o(() => [
                                  c("label", Ie, d(t.$t("description_en")), 1),
                                  l(
                                    p,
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
                                              a[14] || (a[14] = (n) => ee(n)),
                                            ],
                                            options: O.value,
                                            rules: [
                                              r(v)(
                                                e.value.translation.description
                                                  .en,
                                                r(s),
                                              ),
                                            ],
                                            toolbar: "full",
                                            dir: "ltr",
                                            "content-type": "html",
                                          },
                                          null,
                                          8,
                                          ["content", "options", "rules"],
                                        ),
                                        w.value
                                          ? (m(),
                                            _(
                                              "p",
                                              Ae,
                                              d(t.$t("field_required")),
                                              1,
                                            ))
                                          : i("v-if", !0),
                                      ]),
                                      _: 1,
                                    },
                                  ),
                                ]),
                                _: 1,
                              },
                            ),
                            l(f, null, {
                              default: o(() => [
                                i(" 👉 Submit and Cancel "),
                                l(
                                  p,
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
                                        L,
                                        { type: "submit", class: "me-3" },
                                        {
                                          default: o(() => [
                                            ue(d(t.$t("confirm")), 1),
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
      };
    },
  });
const We = ve(Se, [
  [
    "__file",
    "/home/runner/work/1/s/src/modules/websiteDevices/pages/view/CreatingDevice.vue",
  ],
]);
export { We as default };
