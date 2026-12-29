import{
  aj as i,
  af as o
}from"./index-87b322fb.js";import{
  n as s
}from"./toast-eeae9b3d.js";const y=i("blogCategoriesListStore",{
  actions:{
    async fetchBlogCategories(a){
      return await o.get("/blog-category/blog-categories/",
      {
        params:a
      })
    },
    async addBlogCategory(a){
      return await o.post("/blog-category/blog-categories",
      {
        name:{
          ar:a.name.ar,
          en:a.name.en
        }
      })
    },
    async fetchBlogCategory(a){
      if(!a)throw new Error("ID is required to fetch a blog category");try{
        const e=await o.get(`/blog-category/blog-categories/${a}`);return s(e.data.message,
        e.data.status),
        e
      }catch(e){
        throw s(e.response.data.message,
        e.response.data.status),
        e
      }
    },
    async deleteBlogCategory(a){
      try{
        const e=await o.delete(`/blog-category/blog-categories/${a}`);return s(e.data.message,
        e.data.status),
        e
      }catch(e){
        throw s(e.response.data.message,
        e.response.data.status),
        e
      }
    },
    async updateBlogCategory(a,
    e){
      var r,
      g,
      n,
      c;try{
        const t=await o.post(`/blog-category/blog-categories/${a}`,
        e);return s(t.data.message,
        t.data.status),
        t
      }catch(t){
        throw s(((g=(r=t.response)==null?void 0:r.data)==null?void 0:g.message)||"Error",
        ((c=(n=t.response)==null?void 0:n.data)==null?void 0:c.status)??!1),
        t
      }
    }
  }
});export{
  y as b
};
