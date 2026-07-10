import {   MapPinIcon, PencilIcon, Trash2Icon } from 'lucide-react';

// Assuming you have an Address interface defined somewhere, or you can define it here:
interface Address {
  _id: string;
  label: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
}

interface AddressCardProps {
  addr: Address;
  onEditHandler: (addr: Address) => void;
  setAddresses?: React.Dispatch<React.SetStateAction<Address[]>>; // Added this since it was destructured
}

const AddressCard = ({ addr, onEditHandler, setAddresses }: AddressCardProps) => {
  
  const handleDelete = async (id: string) => {
    console.log(id);
    // Your delete logic here
  };

  return (
    <div className='max-w-3xl flex items-start justify-between p-6 rounded-2xl bg-white'>
      {/* left */}
      <div className='flex gap-4'>
        <div className='size-10 rounded-xl bg-app-cream flex-center shrink-0'>
          <MapPinIcon className='size-5 text-app-green' />
        </div>
        
        {/* Content Wrapper (Stacked vertically) */}
        <div className='flex flex-col'>
          <div className='flex items-center gap-2 mb-1'>
            <p className='text-sm font-semibold text-app-green'>{addr.label}</p>
            {addr.isDefault && (
              <span className='inline-flex items-center gap-1 text-xs text-app-green bg-app-cream px-2 py-0.5 rounded-full'>
                <MapPinIcon className='size-2.5' />
                Default
              </span>
            )}
          </div>
          <p className='text-sm text-app-text-light'>
            {addr.address}, {addr.city}, {addr.state}, {addr.zip}
          </p>
        </div>
      </div>
      
      {/* right ( Edit/Delete action) */}
      <div className='flex items-center gap-1'>
        <button onClick={()=> onEditHandler(addr)}
         className='p-2 text-app-light hover:text-app-error
         hover:bg-red-50 rounded-lg transition-colors'>
          <PencilIcon className='size-4'/>
        </button>
         <button onClick={()=> handleDelete(addr._id)} 
          className='p-2 text-app-light hover:text-app-error
         hover:bg-red-50 rounded-lg transition-colors'>
          <Trash2Icon className='size-4'/>
        </button>
      </div>
    </div>
  );
};

export default AddressCard;