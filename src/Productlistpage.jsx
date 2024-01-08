import React, { useEffect, useState } from "react";
import Productlist from "./Productlist";
import { getProductList } from "./api";
import { Button } from "./Button";
import { range } from "lodash";
import { Link, useSearchParams } from "react-router-dom";



const Productlistpage = () => {

  const [Productlistdata, setproductlistdata] = useState({});
  const [loading, setloading] = useState(true);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("dafault");

  let [searchParams, setSearchParams] = useSearchParams();

  let page = +searchParams.get('page')

  page = page || 1;

  useEffect(() => {

    let sortBy;
    let sortType;

    if (sort == 'title') {
      sortBy = 'title';
    } else if (sort == 'priceL2H') {
      sortBy = 'price';
    } else if (sort == 'priceH2L') {
      sortBy = 'price';
      sortType = 'desc';
    }


    getProductList(sortBy, query, page, sortType).then((xyz) => {

      setproductlistdata(xyz);
      setloading(false);


    })
  }, [sort, query, page])


  function handleQueryChange(event) {
    setQuery(event.target.value);

  }
  function handlesortChange(event) {
    setSort(event.target.value);
  }


  return loading ?
    <div>
      loading...
    </div> : (

      <div className="mt-4 px-4  pt-1 pb-4 max-w-6xl mx-auto  bg-white  md:px-24 md:py-20 sm:px-9 sm:py-12 sm:my-15 shadow shadow-black ">
        <div className='md:flex justify-between py-4'>
          <input value={query} className='p-2 border border-gray-500 rounded-md ' placeholder='Search...' onChange={handleQueryChange}></input>

          <select className='p-2 border border-gray-800 rounded-md font-semibold ' onChange={handlesortChange}
            value={sort} >
            <option value="dafault" className='bg-gray-500 border text-white'>Default sort</option>
            <option value="name" className='bg-gray-500  text-white'>Sort by name</option>
            <option value="priceL2H" className='bg-gray-500  text-white'>Sort by: Low price to High price</option>
            <option value="priceH2L" className='bg-gray-500  text-white'>Sort by: High price to Low price</option>

          </select>
        </div>

        {Productlistdata.data.length > 0 && <Productlist data={Productlistdata.data} />}
        <div className="">
        {range(1, Productlistdata.meta.last_page + 1).map((pageNO) => (
          <Link key={pageNO} className={"w-12 p-4 border rounded-md text-center text-white font-medium " + (pageNO === page ? "bg-orange-800" : "bg-orange-600")} to={'?page=' + pageNO}>{pageNO}</Link>
        ))}

          </div> 
      </div>
    )
}
export default Productlistpage;