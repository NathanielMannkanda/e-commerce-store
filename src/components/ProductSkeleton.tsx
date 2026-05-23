const ProductSkeleton = () => {
  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm animate-pulse">

      {/*Image*/}
      <div className="h-56 bg-pink-100 rounded-2xl mb-5" />
      
      {/*Category*/}
      <div className="h-4 w-24 bg-pink-100 rounded mb-4" />

      {/*Title*/}
      <div className="space-y-3 mb-5"> 
        <div className="h-5 bg-pink-100 rounded" />
        <div className="h-5 w-2/3 bg-pink-100 rounded" /> 
      </div>

      {/*Price*/}
      <div className="h-7 w-20 bg-pink-100 rounded mb-6" /> 

      {/*Button*/}
      <div className="h-12 bg-pink-100 rounded-2xl" />


    </div>
  )
}

export default ProductSkeleton