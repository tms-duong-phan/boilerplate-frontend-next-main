'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { RadioGroup } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { AlertCircle } from 'lucide-react'

// Validate bằng zod
const formSchema = z
  .object({
    email: z
      .string()
      .nonempty('Email không được để trống')
      .refine((val) => val.includes('@'), { message: 'Email phải chứa ký tự @.' })
      .refine((val) => val.split('@').length === 2, { message: 'Email chỉ được chứa đúng một ký tự @.' })
      .refine((val) => !val.includes(' '), { message: 'Email không được chứa khoảng trắng.' })
      .refine(
        (val) => {
          const domain = val.split('@')[1]
          return domain && domain.includes('.') && domain.split('.').length >= 2
        },
        { message: '' }
      ),
    password: z
      .string()
      .nonempty('Password không được để trống')
      .min(8, 'Password phải có tối thiểu 8 ký tự')
      .refine((val) => /[A-Z]/.test(val), { message: 'Password phải có ít nhất một chữ cái viết hoa.' })
      .refine((val) => /[a-z]/.test(val), { message: 'Password phải có ít nhất một chữ cái viết thường.' })
      .refine((val) => /\d/.test(val), { message: 'Password phải có ít nhất một số.' }),
    confirmPassword: z.string().nonempty('Vui lòng nhập lại mật khẩu')
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Password không trùng khớp.'
  })

type FormData = z.infer<typeof formSchema>

export default function LoginPage() {
  const [selectedOption, setSelectedOption] = useState('0')
  const [switchOn, setSwitchOn] = useState(false)
  const [radioValue, setRadioValue] = useState('2')
  const [rememberMe, setRememberMe] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: 'onSubmit'
  })

  const onSubmit = (data: FormData) => {
    console.log('Dữ liệu hợp lệ', data)
    alert('Truy cập thành công')
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[rgb(228,222,255)] p-4 overflow-visible">
      <Card className="w-full max-w-md shadow-none">
        <CardContent className="space-y-6 pt-7 m-10 overflow-visible">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* email */}
            <div className="space-y-4 mb-4">
              <label htmlFor="email" className="text-s text-gray-700">
                Email
              </label>
              <div className="relative">
                <input
                  id="email"
                  placeholder="Enter username"
                  className={`rounded-md w-full border px-3 py-2 pr-10 placeholder:text-gray-400 ${
                    errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''
                  }`}
                  {...register('email')}
                />
                {errors.email && (
                  <>
                    <AlertCircle
                      size={18}
                      className="absolute right-3 top-1/3 -translate-y-1/2 text-red-500 pointer-events-none"
                    />
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  </>
                )}
              </div>
            </div>

            {/* password */}
            <div className="space-y-4 mb-4">
              <label htmlFor="password" className="text-s text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  placeholder="********"
                  className={`rounded-md w-full border px-3 py-2 pr-10 placeholder:text-gray-400 ${
                    errors.password ? 'border-red-500 focus-visible:ring-red-500' : ''
                  }`}
                  {...register('password')}
                />
                {errors.password && (
                  <>
                    <AlertCircle
                      size={18}
                      className="absolute right-3 top-1/3 -translate-y-1/2 text-red-500 pointer-events-none"
                    />
                    <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                  </>
                )}
              </div>
            </div>

            {/* confirmPassword */}
            <div className="space-y-4 mb-4">
              <label htmlFor="confirmPassword" className="text-s text-gray-700">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm Password"
                  className={`rounded-md w-full border px-3 py-2 pr-10 placeholder:text-gray-400 ${
                    errors.confirmPassword ? 'border-red-500 focus-visible:ring-red-500' : ''
                  }`}
                  {...register('confirmPassword')}
                />
                {errors.confirmPassword && (
                  <>
                    <AlertCircle
                      size={18}
                      className="absolute right-3 top-1/3 -translate-y-1/2 text-red-500 pointer-events-none"
                    />
                    <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
                  </>
                )}
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center space-x-2 mb-4">
              <Checkbox id="remember" checked={rememberMe} onCheckedChange={setRememberMe} />
              <label htmlFor="remember" className="text-sm text-gray-700 ">
                Remember me
              </label>
            </div>

            {/* Switch */}
            <div className="flex items-center space-x-3 mb-4">
              <Switch id="switch" checked={switchOn} onCheckedChange={setSwitchOn} />
              <label htmlFor="switch" className="text-sm text-gray-700">
                {switchOn ? 'On' : 'Off'}
              </label>
            </div>

            {/* Radio */}
            <RadioGroup
              options={[
                { value: '1', label: 'Radio selection 1' },
                { value: '2', label: 'Radio selection 2' },
                { value: '3', label: 'Radio selection 3' }
              ]}
              value={radioValue}
              onValueChange={setRadioValue}
              className="mb-4"
            />

            {/* Dropdown */}
            <div className="space-y-4 mb-4">
              <label htmlFor="dropdown" className="text-s text-gray-700">
                Dropdown Title
              </label>
              <Select onValueChange={setSelectedOption} value={selectedOption}>
                <SelectTrigger>
                  <SelectValue placeholder="Dropdown option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="option0">Dropdown Option</SelectItem>
                  <SelectItem value="option1">Dropdown Option 1</SelectItem>
                  <SelectItem value="option2">Dropdown Option 2</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Buttons */}
            <div className="flex justify-between pt-2">
              <Button
                type="button"
                className="w-1/3 bg-[rgb(255,255,255)] border border-[rgb(121,92,250)] text-[rgb(121,92,250)] hover:text-white rounded-md"
              >
                Cancel
              </Button>
              <Button type="submit" className="w-1/3 bg-[rgb(121,92,250)] text-white rounded-md">
                Next
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
