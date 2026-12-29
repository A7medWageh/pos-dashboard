import{
  aj as c,
  af as s
}from"./index-87b322fb.js";import{
  n as w
}from"./toast-eeae9b3d.js";const m=c("areasOfWorkStore",{
  actions:{
    fetchAreasOfWork(e){
      return s.get("/area-of-work/area_of_works",
      {
        params:e
      })
    },
    fetchAreaOfWork(e){
      return new Promise((r,
      o)=>{
        e&&s.get(`/area-of-work/area_of_works/${e}`).then(a=>r(a)).catch(a=>o(a))
      })
    },
    createAreaOfWork(e){
      return new Promise((r,
      o)=>{
        s.post("/area-of-work/area_of_works",
        e).then(a=>{
          r(a)
        }).catch(a=>{
          o(a)
        })
      })
    },
    updateAreaOfWork(e,
    r){
      return new Promise((o,
      a)=>{
        s.post(`/area-of-work/area_of_works/${e}`,
        r).then(t=>o(t)).catch(t=>a(t))
      })
    },
    deleteAreaOfWork(e){
      return new Promise((r,
      o)=>{
        s.delete(`/area-of-work/area_of_works/${e}`).then(a=>{
          r(a),
          w(a.data.message,
          a.data.status)
        }).catch(a=>{
          var t,
          f,
          n,
          k;o(a),
          w(((f=(t=a.response)==null?void 0:t.data)==null?void 0:f.message)||"حدث خطأ",
          ((k=(n=a.response)==null?void 0:n.data)==null?void 0:k.status)||"error")
        })
      })
    }
  }
});export{
  m as a
};
