import React ,{useState} from 'react'
import {useForm} from 'react-hook-form'

function LoginForm() {
  const[showpassword , setShowpassword] = useState();
  const {register, handleSubmit , watch , formState:{errors}} = useForm()
  //live tracking..
  const passwordState = watch("password", "");
  const feedbackText = watch("feedback", "");

  const onSubmit = (data)=>{
    console.log(data)
  };
  return (
    <div className='flex justify-center h-[730px] items-center border bg-blue-800'>
      <div className='shadow border w-[450px] px-5 py-10 bg-white rounded-xl '>
        <form onSubmit={handleSubmit(onSubmit)}>
          <h1 className='text-2xl font-bold flex justify-center'>Login</h1>
          {/* Email*/}
          <div>
            <label htmlFor=""  className='font-bold'>Email</label>
              <input type="email"
                {...register("email",{
                  required: "Email is required!",
                })}
                placeholder='abc@gmail.com'
                className='w-full border py-1 px-5'
              />
              {/*Error message*/}
              {errors.email &&(
                <p className='text-red-500'>{errors.email.message}</p>
              )}
          </div>
          {/*Password*/}
          <div className='relative'>
            <label htmlFor="" className='font-bold'>Password</label>
            <div className=''>
              <input type={showpassword ? "text" : 'password'} 
                 {...register("password",{
                   required: "password is required",
                   minLength :{
                     value:8,
                     message: "password should have 8 characters",
                   }
                 })} placeholder='********'
                     className='w-full border py-1 px-5' />
            {/* show password & hide password*/}
            <span className='absolute right-5'>
              {!showpassword ? (
                <button className='mt-1' onClick={()=> setShowpassword(!showpassword)}>Show</button>
              ) :(
                <button className='mt-1' onClick={()=> setShowpassword(!showpassword)}>Hide</button>
              )}
            </span>
            </div>
            {/* passwordState (poor, mediam, strong)*/}
            <div>
              {passwordState.length >= 10 ? (
                <span className='text-green-500'>Strong</span>
              ) : passwordState.length >= 3 ? (
                <span className='text-yellow-400'>Medium</span>
              ) : passwordState.length > 0 ? (
                <span className='text-red-500'>Poor</span>
              ) : null}
            </div>
            {/*Error message*/}
            {errors.password && (
                <p className='text-red-500'>{errors.password.message}</p>
              )}
          </div>
          {/* feedback */}
          <div className='relative'>
            <label htmlFor="" className='font-bold'>Feedback</label>
            <textarea  
            maxLength={250}
            {...register ("feedback",{
              required:"feedback is required",
              minLength : {
                value:10,
                message : "feedback should be have 10 word"
              },
            })}
              className='w-full border'
              />
            <p className='absolute right-2.5 bottom-5'>{feedbackText.length} /250</p>
            {/*Error message*/}
            {errors.feedback &&(
              <p className='text-red-500'>{errors.feedback.message}</p>
            )}
          </div>
            {/*submit btn*/}
            <button type='submit' className='text-xl font-bold text-white bg-blue-600 w-full border-none rounded-sm'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default LoginForm