import { Button } from '@/components/ui/button'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import React from 'react'
import { Control, Controller, useForm, UseFormHandleSubmit } from "react-hook-form";
import { VerifyOtpForm } from '../schema/auth.schema';


interface Props {
  control: Control<VerifyOtpForm>;
  handleSubmit: UseFormHandleSubmit<VerifyOtpForm>;
  onSubmit: (data: VerifyOtpForm) => void;
  isValid: boolean;
  isVerifying: boolean;
  error?: string;
  timer: number;
  onResend: () => void;
}


function VerifyOtpComponent({
  control,
  handleSubmit,
  onSubmit,
  isValid,
  isVerifying,
  error,
  timer,
  onResend,
}: Props) {
     
  return (
     <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-6 w-full flex flex-col items-center"
    >
      <div className="w-full max-w-md rounded-xl bg-white p-6 space-y-5">
        <Controller
          name="otp"
         control={control}
          render={({ field }) => (
            <InputOTP
              maxLength={6}
              value={field.value}
              onChange={field.onChange}
              autoFocus
            >
              <InputOTPGroup className="flex justify-center gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <InputOTPSlot
                    key={i}
                    index={i}
                    className="w-12 h-12 text-lg font-bold rounded-md border border-gray-500 us-visible:ring-gold focus:ring-1 focus:border-gold text-gray-500 t-center "
                  />
                ))}
              </InputOTPGroup>
            </InputOTP>
          )}
        />

         {error && <p className="text-destructive text-sm">{error}</p>} 

        <Button
          type="submit"
          disabled={!isValid || isVerifying}
          className="w-full bg-red-500  hover:bg-red-600 eground h-10 mt-2"
        >
          Verify
        </Button>

        <div className="text-center text-sm text-gray-600">
          Didn't receive the email?
           {timer > 0 ? ( 
            <span className="ml-1 text-gray-500">
              Resend in  s
            </span>
        ) : (
            <Button
               onClick={onResend}
              className="text-gray-500 er:underline bg-transparent hover:bg-transparent h-10 p-0 ml-1"
              variant="link"
              type="button"
            >
              Resend
            </Button>
         )}
        </div>
      </div>
    </form>
  )
}

export default VerifyOtpComponent;
