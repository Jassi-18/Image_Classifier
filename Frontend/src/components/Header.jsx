import React from 'react';
import PropTypes from 'prop-types';

const Header = ({ title }) => {
  return (
    <header className="bg-red-900 text-gray-100 p-4 text-center ">
        <h1 className='text-5xl font-bold text-center my-10'>{title}</h1>
    </header>
  );
};

Header.propTypes={
    title: PropTypes.func.isRequired,
};
export default Header;