const ProductSkeleton = () => {
  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm animate-pulse dark:bg-zinc-900">

      {/*Image*/}
      <div className="h-56 bg-pink-100 rounded-2xl mb-5 dark:bg-zinc-700" />

      {/*Category*/}
      <div className="h-4 w-24 bg-pink-100 rounded mb-4 dark:bg-zinc-700" />

      {/*Title*/}
      <div className="space-y-3 mb-5"> 
        <div className="h-5 bg-pink-100 rounded dark:bg-zinc-700" />
        <div className="h-5 w-2/3 bg-pink-100 rounded dark:bg-zinc-700" /> 
      </div>

      {/*Price*/}
      <div className="h-7 w-20 bg-pink-100 rounded mb-6 dark:bg-zinc-700" /> 

      {/*Button*/}
      <div className="h-12 bg-pink-100 rounded-2xl dark:bg-zinc-700" />


    </div>
  )
}

export default ProductSkeleton