export const Footer = () => {
  return (
    <footer>
      <div className='container mx-auto py-4'>
        <p className='text-center text-gray-600 text-sm'>
          &copy; {new Date().getFullYear()} Bewear Clothing. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};
