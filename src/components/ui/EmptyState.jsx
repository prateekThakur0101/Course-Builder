import { IoDocumentOutline } from 'react-icons/io5';
const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-96 p-10">
      <div className="mb-6">
        <IoDocumentOutline className="w-24 h-24 text-gray-300" />
      </div>
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Nothing added here yet</h2>
      <p className="text-gray-600 text-center">
        Click on the [+] Add button to add items to this course
      </p>
    </div>
  );
};

export default EmptyState;
