'use client'
import React from 'react'
import ReactDatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar } from '@/shared/assets/icons/Calendar'
import { cn } from '@/shared/lib/utils'
import { Input } from '@/shared/ui/base/Inputs'
import { Popover } from '@/shared/ui/base/Popover'
import TimeField from 'react-simple-timefield'

interface DatePickerProps {
  value: Date | null
  onChange: (value: Date | null) => void
  error?: boolean
  isDisabled?: boolean
  isRequired?: boolean
  placeholder?: string
  className?: string
  name?: string
}

const pad = (n: number) => n.toString().padStart(2, '0')

const formatTime12 = (date: Date) => {
  let hour = date.getHours()
  const minute = date.getMinutes()
  const ampm = hour >= 12 ? 'PM' : 'AM'
  hour = hour % 12
  if (hour === 0) hour = 12
  return `${pad(hour)}:${pad(minute)}`
}

const CustomDatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  error = false,
  isDisabled = false,
  isRequired = false,
  placeholder = 'Оберіть дату',
  className,
  name,
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [time, setTime] = React.useState('12:00')
  const [ampm, setAmpm] = React.useState<'AM' | 'PM'>('AM')
  const [internalDate, setInternalDate] = React.useState<Date | null>(value)
  const today = React.useMemo(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  }, [])
  const [currentMonth, setCurrentMonth] = React.useState<number>(
    value ? value.getMonth() : today.getMonth()
  )
  const [currentYear, setCurrentYear] = React.useState<number>(
    value ? value.getFullYear() : today.getFullYear()
  )

  React.useEffect(() => {
    setInternalDate(value)
    if (value && (!internalDate || value.getTime() !== internalDate.getTime())) {
      const hour = value.getHours()
      const minute = value.getMinutes()
      setAmpm(hour >= 12 ? 'PM' : 'AM')
      let hour12 = hour % 12
      if (hour12 === 0) hour12 = 12
      setTime(`${pad(hour12)}:${pad(minute)}`)
      setCurrentMonth(value.getMonth())
      setCurrentYear(value.getFullYear())
    }
  }, [value])

  const handleDateChange = (date: Date | null) => {
    if (!date) {
      setInternalDate(null)
      onChange(null)
      return
    }
    const [hh, mm] = time.split(':')
    let hour = Number(hh)
    if (ampm === 'PM' && hour < 12) hour += 12
    if (ampm === 'AM' && hour === 12) hour = 0
    const d = new Date(date)
    d.setHours(hour)
    d.setMinutes(Number(mm))
    d.setSeconds(0, 0)
    setAmpm(hour >= 12 ? 'PM' : 'AM')
    setInternalDate(d)
    onChange(d)
  }

  const handleTimeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    if (val === '') {
      setTime('00:00')
      if (internalDate) {
        const d = new Date(internalDate)
        d.setHours(0)
        d.setMinutes(0)
        d.setSeconds(0, 0)
        onChange(d)
      }
      return
    }
    const [hh, mm] = val.split(':')
    const hour = Number(hh)
    const minute = Number(mm)
    if (
      val.length === 5 &&
      !isNaN(hour) &&
      !isNaN(minute) &&
      hour >= 0 &&
      hour <= 12 &&
      minute >= 0 &&
      minute <= 59
    ) {
      setTime(val)
      if (internalDate) {
        const d = new Date(internalDate)
        d.setHours(hour)
        d.setMinutes(minute)
        d.setSeconds(0, 0)
        onChange(d)
      }
    } else {
      setTime(val)
    }
  }

  const handleAmpmChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newAmpm = e.target.value as 'AM' | 'PM'
    setAmpm(newAmpm)
    if (internalDate) {
      const [hh, mm] = time.split(':')
      let hour = Number(hh)
      // let hour = internalDate.getHours();
      if (newAmpm !== ampm) {
        if (newAmpm === 'PM' && hour < 12) hour += 12
        if (newAmpm === 'AM' && hour >= 12) hour -= 12
      }
      const d = new Date(internalDate)
      d.setHours(hour)
      d.setMinutes(Number(mm))
      onChange(d)
    }
  }

  const handleMonthChange = (date: Date) => {
    setCurrentMonth(date.getMonth())
    setCurrentYear(date.getFullYear())
  }

  return (
    <Popover
      trigger={
        <div className="relative w-full" tabIndex={0}>
          <Input
            ref={inputRef}
            value={internalDate ? `${internalDate.toLocaleDateString()} ${time} ${ampm}` : ''}
            onChange={() => {}}
            error={error}
            name={name}
            isDisabled={isDisabled}
            isRequired={isRequired}
            placeholder={placeholder}
            className={cn('pr-20 cursor-pointer', className)}
            readOnly
            aria-label="Вибрати дату і час"
          />
          {!error && (
            <span className="absolute right-[20px] top-1/2 -translate-y-1/2 p-0 bg-transparent border-none outline-none pointer-events-none">
              <Calendar className="w-5 h-5 text-solidOutlines" />
            </span>
          )}
        </div>
      }
      className="max-w-[320px] w-full p-0 bg-background rounded-xl shadow-xl border border-hoverBg mt-2 z-50"
      autoFocusPanel={true}
    >
      {/* Верхня панель: дата + час */}
      <div className="flex items-center justify-between gap-4 px-4 pt-4 pb-2">
        <div className="flex flex-col items-center">
          <span className="text-base font-medium font-radio-canada leading-normal tracking-[0.34px] max-720:text-sm text-textColor ">
            Date
          </span>
          <span className="text-textColor text-base font-normal font-radio-canada leading-normal tracking-[0.34px] max-720:text-sm">
            {internalDate ? internalDate.toLocaleDateString() : '--/--/----'}
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-base font-medium text-textColor">Hour</span>
          <div className="flex items-center">
            <TimeField
              value={time}
              onChange={(_e, value) =>
                handleTimeInput({
                  target: { value },
                } as React.ChangeEvent<HTMLInputElement>)
              }
              input={
                <input
                  className="w-14 bg-background px-1 py-0.5 text-textColor outline-none text-center text-base font-normal font-radio-canada leading-normal tracking-[0.34px] max-720:text-sm"
                  aria-label="Вибрати час"
                  placeholder="hh:mm"
                  disabled={isDisabled}
                  type="text"
                  autoComplete="off"
                  inputMode="numeric"
                />
              }
              colon=":"
              showSeconds={false}
            />
            <select
              className="bg-background cursor-pointer text-textColor text-base font-normal font-radio-canada leading-normal tracking-[0.34px] max-720:text-sm outline-none"
              value={ampm}
              onChange={handleAmpmChange}
              aria-label="AM/PM"
              disabled={isDisabled}
            >
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
        </div>
      </div>
      {/* Календар */}
      <ReactDatePicker
        selected={internalDate}
        onChange={handleDateChange}
        onMonthChange={handleMonthChange}
        inline
        calendarClassName="!w-full !bg-background !border-none"
        dayClassName={(date) => {
          const d = new Date(date)
          d.setHours(0, 0, 0, 0)
          const isPast = d < today
          const isSelected =
            internalDate && d.getTime() === new Date(internalDate.setHours(0, 0, 0, 0)).getTime()
          const isOtherMonth = d.getMonth() !== currentMonth || d.getFullYear() !== currentYear
          return cn(
            '!text-base !font-medium !leading-[2.4] !w-10 !h-10',
            isPast && 'isPastDay !text-hoverBg !pointer-events-none',
            !isPast && '!text-textColor',
            isSelected && '!text-background !bg-accent selectedDay'
          )
        }}
        monthClassName={() => '!text-base !font-medium !text-textColor'}
        yearClassName={() => '!text-base !font-medium !text-textColor'}
        weekDayClassName={() => '!text-base !font-medium !text-textColor'}
        disabled={isDisabled}
      />
    </Popover>
  )
}

export { CustomDatePicker as DatePicker }
