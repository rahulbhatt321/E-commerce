import axios from "axios";

// export function getProductData(id){
//     console.log("dsdsd");
//     const data =  axios.get("https://dummyjson.com/products/" + id);
//     return data.then((response) => {
//         console.log("getProductData",response.data);
//     });
    
// }




export const getProductData = async (id) => {
  const response = await axios.get("https://dummyjson.com/products/" + id);
  return await response.data;
};

export async function getProductList(sortBy, search, page, sortType){
console.log('search', search) 

  let params = {};

  if (sortBy) {
    params.sortBy = sortBy;
  }
  if (sortType) {
    params.sortType = sortType;
  }
  if (search) {
    params.search = search;
  }
  if (page) {
    params.page = page;
  }

  const xyz = axios.get("https://myeasykart.codeyogi.io/products", {
    params,
  });

  const data = await xyz;
  return data.data;
}

