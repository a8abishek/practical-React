import React from 'react'

function Category() {
  return (
    <div className='p-5 bg-white w-[98%] mx-auto my-2'>
        <div className='flex justify-around w-[80%] mx-auto '>
            <div className='flex flex-col items-center'>
                <img src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTt5lHve6bv-mmSmymkzN7RIRtKUnGE7ersPPMlXyFPpSDIHgcAQT_jgQ8vRfgRxYYCI3cWQe_JP4V_-aM_elBxvb5BOrKx6Tq35cSDj8iPUp6CxQ_JL7ZLfQ" alt="image" className='w-25 h-25 object-cover' />
                <span>Men's clothing</span>
            </div>
            <div className='flex flex-col items-center'>
                <img src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSSSk4j05jU8s5qubcPTRhpuXriEaD4w-sIC16u3rIq3VXcnL-1CwLPo3Y_6Zh5ufQsPtQUi7hsOOAVpjRGws00jprfEcaDBEYkDCR0E8RI4mU1ifyuMnE8YwiiJHVG1kGM6sPFKtg&usqp=CAc" alt="image" className='w-25 h-25' />
                <span>Women's clothing</span>
            </div>
            <div className='flex flex-col items-center'>
                <img src="https://blingvine.com/cdn/shop/articles/the-floral-fiesta-10-stunning-blingvine-designs-for-the-summers-642985_1100x.jpg?v=1636708030" alt="image" className='w-25 h-25 object-cover' />
                <span>Jewellery</span>
            </div>
             <div className='flex flex-col items-center'>
                <img src="https://www.schott.com/-/media/project/onex/shared/teasers/consumer-electronics/consumer-electronics_01-displays_00_720x450.jpg?rev=fe6df7a508644a7d8e294e6c294a317b" alt="image" className='w-25 h-25 object-cover'/>
                <span>Electronics</span>
            </div>
            <div className='flex flex-col items-center'>
                <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS3mbR5nE0WdrxU_9sECsLgRzwDJUvQEDgDwUlMIG16dRzm--dBPquOqGvA5ni407ZAIqlAw9lnGpkvbka_rw5tRAZsTWik9gMi63bKrPFG9ZPVA1hZeccBraej1KvbVgwaHqMK&usqp=CAc" alt="image" className='w-25 h-25 object-cover' />
                <span>Toys</span>
            </div>
            <div className='flex flex-col items-center'>
                <img src="https://www.shutterstock.com/image-illustration/brown-paper-bag-overflows-groceries-600nw-2601762407.jpg" alt="image" className='w-25 h-25 object-cover' />
                <span>Grocery</span>
            </div>
        </div>
    </div>
  )
}

export default Category