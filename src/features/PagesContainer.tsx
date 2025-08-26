import { TabGroup, TabList, Tab, TabPanels, TabPanel } from "@headlessui/react";
import { useState, type ReactNode, memo } from "react";
import GlobalHeader from "./GlobalHeader";
import HomePage from "./HomePage";
import Company from "./Company";
import Cars from "./Cars";

type TabItem = { name: string; content: ReactNode };

const MemoCars = memo(Cars);

const tabs: TabItem[] = [
  { name: "Home", content: <HomePage /> },
  { name: "Cars", content: <MemoCars/> },
  { name: "Company", content: <Company /> },
  { name: "Order", content: <div>Order</div> },
];
export default function PagesContainer() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  return (
    <div className="h-screen w-screen bg-[#1f1e23] px-[5vw] lg:px-[10vw] flex justify-center items-center">
      <GlobalHeader />

      <TabGroup selectedIndex={selectedIndex} onChange={setSelectedIndex}>
        <div className="m-0 fixed w-full md:w-[60%] top-[12vh] left-[5%] md:left-[20%] z-[3] bg-black border-none">
          <TabList className="flex gap-2 justify-center">
            {tabs.map((t) => (
              <Tab
                key={t.name}
                className="text-[#D2D2D2] uppercase w-1/4 m-0 text-center text-[10px] md:text-[12px] tracking-[1px] md:tracking-[2px] py-[12px] px-[16px] opacity-70 hover:opacity-100 focus:outline-none focus:ring-0 data-[selected]:opacity-100 data-[selected]:border-b-2 data-[selected]:border-current"
              >
                {t.name}
              </Tab>
            ))}
          </TabList>
        </div>

        <TabPanels className="pt-4">
          {tabs.map((t) => (
            <TabPanel key={t.name} unmount>{t.content}</TabPanel>
          ))}
        </TabPanels>
      </TabGroup>
    </div>
  );
}
