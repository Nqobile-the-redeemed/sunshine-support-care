import type { Metadata } from 'next'
import Link from 'next/link'
import { SunshinePageShell } from '@/components/site/SunshineShell'

const title = 'Modern Slavery and Human Trafficking Statement'

export const metadata: Metadata = {
  title,
  description: 'Sunshine Support Care’s position on modern slavery, ethical recruitment and responsible sourcing.'
}

export default function ModernSlaveryStatementPage() {
  return (
    <SunshinePageShell>
      <main className='bg-white'>
        <section className='bg-[#FFF3D2] px-4 py-12 sm:px-6 sm:py-16 lg:px-8'>
          <div className='mx-auto max-w-4xl'>
            <p className='mb-3 text-sm font-semibold text-[#2F7668]'>Sunshine Support Care</p>
            <h1 className='text-3xl font-extrabold text-[#37313C] sm:text-4xl'>{title}</h1>
            <p className='mt-4 max-w-2xl leading-7 text-[#625B66]'>
              We do not tolerate modern slavery, forced labour, servitude or human trafficking in our care services or
              supply chains. Everyone who works in or supports our services should be treated with dignity and be free
              from coercion and exploitation.
            </p>
          </div>
        </section>

        <div className='mx-auto max-w-4xl divide-y divide-[#EEE3C6] px-4 py-4 sm:px-6 lg:px-8'>
          <section className='py-6'>
            <h2 className='text-xl font-bold'>Fair recruitment</h2>
            <p className='mt-3 max-w-2xl leading-7 text-[#625B66]'>
              We are committed to clear employment terms and fair recruitment in domiciliary care and supported living.
              Workers should not be charged recruitment fees or asked to hand over identity documents for safekeeping.
              They should be free to raise concerns without fear of retaliation.
            </p>
          </section>
          <section className='py-6'>
            <h2 className='text-xl font-bold'>Responsible sourcing</h2>
            <p className='mt-3 max-w-2xl leading-7 text-[#625B66]'>
              We expect suppliers and recruitment agencies to follow the same standards. We commit to checking for
              exploitation risks when choosing suppliers, with particular attention to recruitment and agency staffing,
              and taking appropriate action when concerns are identified.
            </p>
          </section>
          <section className='py-6'>
            <h2 className='text-xl font-bold'>Raising a concern</h2>
            <p className='mt-3 max-w-2xl leading-7 text-[#625B66]'>
              Staff, people who use our services, families and suppliers can raise concerns through our contact page. We
              will take reports seriously, prioritise the safety of anyone affected and refer concerns to safeguarding
              or other relevant authorities where appropriate. Please do not send sensitive personal details through the
              general contact form.
            </p>
            <Link
              href='/contact'
              className='mt-5 inline-flex min-h-11 items-center rounded-md bg-[#2F7668] px-4 py-2 text-sm font-semibold text-white hover:bg-[#285f54]'
            >
              Contact us
            </Link>
          </section>
        </div>
      </main>
    </SunshinePageShell>
  )
}
