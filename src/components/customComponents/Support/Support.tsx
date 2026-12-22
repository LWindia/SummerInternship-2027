'use client'
import { Card } from "@/components/ui/card"
import { Building2, Cpu } from "lucide-react"
import { Khand } from "next/font/google"

const khand = Khand({
  weight: ['400', '600'],
  subsets: ['latin']
})

export default function SupportContact() {
  return (
    <section className="w-full bg-lw-ink py-6">
    <Card className="max-w-6xl mx-auto min-h-[10rem] bg-transparent border-[0px] shadow-none font-sans p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="space-y-2 mb-8">
          <h3 className={`text-[2.25rem] font-semibold leading-tight text-center md:text-left md:text-[2.25rem] sm:text-3xl ${khand.className}`}>
            <span className="text-lw-red">Summer Learner Support</span>
          </h3>
          <p className="text-lg md:text-[1.25rem] text-center md:text-left text-white/80 font-normal">
            Talk to our experts. We&apos;re available 24/7.
          </p>
        </div>

        {/* Support Options */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Management Queries */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-lw-red/15">
                <Building2 className="h-5 w-5 text-lw-red-bright" aria-hidden />
              </span>
              <span className="text-[1.275rem] text-white font-semibold">Management queries</span>
            </div>
            <a
              href="tel:93510 09002"
              className="inline-flex items-center gap-3 px-4 py-2 rounded-[0.375rem] text-[1.375rem] font-semibold border border-lw-red text-white hover:bg-lw-red transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 3C2 2.44772 2.44772 2 3 2H5.15287C5.64171 2 6.0589 2.35341 6.13927 2.8356L6.87858 7.27147C6.95075 7.70451 6.73206 8.13397 6.3394 8.3303L4.79126 9.10437C5.90756 11.8783 8.12168 14.0924 10.8956 15.2087L11.6697 13.6606C11.866 13.2679 12.2955 13.0492 12.7285 13.1214L17.1644 13.8607C17.6466 13.9411 18 14.3583 18 14.8471V17C18 17.5523 17.5523 18 17 18H15C7.8203 18 2 12.1797 2 5V3Z"/>
              </svg>
              +91 93510 09002
            </a>
          </div>

          {/* Technical Queries */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-lw-red/15">
                <Cpu className="h-5 w-5 text-lw-red-bright" aria-hidden />
              </span>
              <span className="text-[1.275rem] text-white font-semibold">Technical queries</span>
            </div>
            <a
              href="tel:+91 83064 53222"
              className="inline-flex items-center gap-3 px-4 py-2 rounded-[0.375rem] text-[1.375rem] font-semibold border text-white border-lw-red hover:bg-lw-red transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 3C2 2.44772 2.44772 2 3 2H5.15287C5.64171 2 6.0589 2.35341 6.13927 2.8356L6.87858 7.27147C6.95075 7.70451 6.73206 8.13397 6.3394 8.3303L4.79126 9.10437C5.90756 11.8783 8.12168 14.0924 10.8956 15.2087L11.6697 13.6606C11.866 13.2679 12.2955 13.0492 12.7285 13.1214L17.1644 13.8607C17.6466 13.9411 18 14.3583 18 14.8471V17C18 17.5523 17.5523 18 17 18H15C7.8203 18 2 12.1797 2 5V3Z"/>
              </svg>
              +91 83064 53222
            </a>
          </div>
        </div>
      </div>
    </Card>
    </section>
  )
}