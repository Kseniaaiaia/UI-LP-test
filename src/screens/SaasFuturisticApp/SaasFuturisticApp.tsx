import React from "react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";

const navigationLinks = [
  { label: "Features" },
  { label: "Pricing" },
  { label: "About us" },
];

export const SaasFuturisticApp = (): JSX.Element => {
  return (
    <div className="flex flex-col items-center relative bg-[#0b0121]">
      <header className="flex items-start justify-center px-6 py-0 relative self-stretch w-full flex-[0_0_auto] bg-[#0b0121]">
        <div className="flex w-[1200px] items-center justify-center relative">
          <div className="flex w-[1200px] items-center justify-between relative">
            <div className="inline-flex items-start relative flex-[0_0_auto]">
              <div className="w-[138px] h-[22px] justify-center gap-2.5 flex items-center relative">
                <div className="relative w-[140px] h-[22px] mr-[-2.00px]">
                  <div className="absolute top-0 left-0 w-[22px] h-[22px] [background:url(../valtflow-icon.png)_50%_50%_/_cover]" />

                  <div className="absolute top-0 left-8 h-[22px] flex items-center justify-center [font-family:'Montserrat',Helvetica] font-bold text-[#ebebeb] text-[22px] tracking-[-0.66px] leading-[22px] whitespace-nowrap">
                    Vaultflow
                  </div>
                </div>
              </div>
            </div>

            <nav className="inline-flex items-center gap-8 relative flex-[0_0_auto]">
              {navigationLinks.map((link, index) => (
                <button
                  key={index}
                  className="inline-flex items-start px-3 py-6 relative flex-[0_0_auto] cursor-pointer bg-transparent border-0"
                >
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-normal text-[#ebebeb] text-base tracking-[0] leading-6 whitespace-nowrap">
                    {link.label}
                  </div>
                </button>
              ))}

              <Button className="inline-flex items-center justify-center gap-2 px-5 py-2 relative flex-[0_0_auto] bg-[#ebebeb] rounded-[50px] border border-solid hover:bg-[#d5d5d5] h-auto">
                <span className="relative w-fit mt-[-1.00px] ml-[-1.00px] [font-family:'Montserrat',Helvetica] font-normal text-[#0b081c] text-base tracking-[0] leading-6 whitespace-nowrap">
                  Download the app
                </span>
              </Button>

              <Button
                variant="outline"
                className="gap-2 px-5 py-2 rounded-[50px] border border-solid border-[#ebebeb] inline-flex items-center justify-center relative flex-[0_0_auto] bg-transparent hover:bg-[#ebebeb1a] h-auto"
              >
                <span className="relative w-fit mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-normal text-[#ebebeb] text-base tracking-[0] leading-6 whitespace-nowrap">
                  Talk to an expert
                </span>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <section className="flex flex-col items-center gap-20 pt-[170px] pb-20 px-5 relative self-stretch w-full flex-[0_0_auto] [background:url(../hero-stack.png)_50%_50%_/_cover]">
        <div className="flex flex-col w-[960px] items-center gap-20 relative flex-[0_0_auto]">
          <div className="flex flex-col items-center gap-6 relative self-stretch w-full flex-[0_0_auto]">
            <Badge
              variant="outline"
              className="flex w-[417.62px] items-start px-[19.81px] py-[9.91px] relative flex-[0_0_auto] rounded-[61.91px] border-[1.24px] border-solid border-[#ffffff4c] bg-transparent hover:bg-transparent"
            >
              <span className="relative w-fit mt-[-1.24px] [font-family:'Montserrat',Helvetica] font-normal text-[#f2f4f8] text-[17.3px] text-center tracking-[0] leading-[26.0px] whitespace-nowrap">
                We just raised $20M in Series B. Learn more
              </span>
            </Badge>

            <div className="flex flex-col items-center gap-6 relative self-stretch w-full flex-[0_0_auto]">
              <h1 className="relative self-stretch mt-[-1.00px] bg-[linear-gradient(179deg,rgba(236,236,236,1)_0%,rgba(236,236,236,0)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Montserrat',Helvetica] font-medium text-transparent text-[80px] text-center tracking-[-2.40px] leading-[80px]">
                Modern analytics
                <br />
                for the modern world
              </h1>

              <div className="flex w-[600px] items-start justify-center relative flex-[0_0_auto]">
                <p className="relative flex items-center justify-center flex-1 mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-normal text-[#ebebeba6] text-lg text-center tracking-[0] leading-[28.8px]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros elementum tristique.
                </p>
              </div>
            </div>

            <div className="inline-flex items-start justify-center gap-4 pt-4 pb-0 px-0 relative flex-[0_0_auto]">
              <Button className="gap-2 px-6 py-3 bg-[#ebebeb] rounded-[60px] inline-flex items-center justify-center relative flex-[0_0_auto] hover:bg-[#d5d5d5] h-auto">
                <span className="relative w-fit mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-normal text-[#0b081c] text-base tracking-[0] leading-6 whitespace-nowrap">
                  Download the app
                </span>
              </Button>

              <Button
                variant="outline"
                className="px-6 py-3 self-stretch rounded-[60px] border border-solid border-[#ebebeb] inline-flex items-center justify-center relative flex-[0_0_auto] bg-transparent hover:bg-[#ebebeb1a] h-auto"
              >
                <span className="relative w-fit mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-normal text-[#ebebeb] text-base tracking-[0] leading-6 whitespace-nowrap">
                  Talk to an expert
                </span>
              </Button>
            </div>
          </div>

          <div className="flex flex-col h-[472px] items-center justify-center relative self-stretch w-full rounded-3xl shadow-[0px_-2px_40px_#bb9bff26,0px_-2px_10px_#e9dfff4c,inset_0px_0.5px_0px_#ffffff80] [background:url(../image-wrapper.png)_50%_50%_/_cover]">
            <span className="relative w-fit [font-family:'Montserrat',Helvetica] font-normal text-transparent text-base tracking-[0] leading-6 whitespace-nowrap">
              Dummy text to delete in Webflow
            </span>
          </div>
        </div>
      </section>

      <section className="flex-col gap-10 px-5 py-[60px] self-stretch w-full flex-[0_0_auto] flex items-center relative">
        <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Montserrat',Helvetica] font-normal text-transparent text-xl tracking-[0] leading-5">
          <span className="text-[#ffffffcc] leading-[26px]">
            Trusted by teams at over{" "}
          </span>

          <span className="font-medium text-[#ffffffcc] leading-[26px]">
            1,000
          </span>

          <span className="text-[#ffffffcc] leading-[26px]">
            {" "}
            of the world&apos;s leading organizations
          </span>
        </p>

        <img
          className="relative self-stretch w-full flex-[0_0_auto]"
          alt="Content"
          src="/content.svg"
        />
      </section>
    </div>
  );
};
