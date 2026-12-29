import{
  aj as l,
  af as s
}from"./index-87b322fb.js";import{
  n as g
}from"./toast-eeae9b3d.js";const b=l("blogsListStore",{
  actions:{
    fetchBlogs(e){
      return s.get("/blog/blogs",
      {
        params:e
      })
    },
    fetchBlog(e){
      return new Promise((o,
      a)=>{
        e&&s.get(`/blog/blogs/${e}`).then(t=>o(t)).catch(t=>a(t))
      })
    },
    deleteBlog(e){
      return new Promise((o,
      a)=>{
        s.delete(`/blog/blogs/${e}`).then(t=>{
          o(t),
          g(t.data.message,
          t.data.status)
        }).catch(t=>{
          a(t),
          g(t.response.data.message,
          t.response.data.status)
        })
      })
    },
    createBlog(e){
      return s.post("/blog/blogs",
      e)
    },
    updateBlog(e,
    o){
      return s.post(`/blog/blogs/${e}`,
      o)
    }
  }
});export{
  b
};
