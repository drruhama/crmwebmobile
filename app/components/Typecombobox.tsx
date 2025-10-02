'use client';

import { Combobox, ComboboxButton, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react';
import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/20/solid'



export default function TypeComboBox({defValue, onSelect }: any) {
  const [selected, setSelected] = useState(defValue);
  const [query, setQuery] = useState('');
  const options = ["Building & Mining", "Customer Goods", "F n B Pharmaceutical", "Marine", "Offshore", "Oil & Gas", "Oleo Chemical & Refinery", "Palm Oil", "Petrochemical", "Power Plant", "Waterwork", "Lainnya"]
  const filteredOptions =
    query === ''
      ? options
      : options.filter((option) =>
          option.toLowerCase().includes(query.toLowerCase())
        );

  return (
    <div className="w-full">
      <Combobox value={selected} onChange={(val: any) => {
        setSelected(val);
        onSelect(val);
      }}>
        <div className="relative">
          <ComboboxInput
            className="w-full border border-black rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Cari..."
            onChange={(event) => setQuery(event.target.value)}
          />
          <ComboboxButton className="group absolute inset-y-0 right-0 px-2.5">
            <ChevronDownIcon className="size-4 fill-black/60 group-data-hover:fill-white" />
          </ComboboxButton>

          <ComboboxOptions className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white border border-gray-200 shadow-lg z-10">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-2 text-gray-500">Tidak ditemukan</div>
            ) : (
              filteredOptions.map((option, index) => (
                <ComboboxOption
                  key={index}
                  value={option}
                  className={({ active }) =>
                    `cursor-pointer px-4 py-2 ${
                      active ? 'bg-blue-500 text-white' : ''
                    }`
                  }
                >
                  {option}
                </ComboboxOption>
              ))
            )}
          </ComboboxOptions>
        </div>
      </Combobox>
    </div>
  );
}
