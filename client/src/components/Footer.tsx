const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white mt-10">
            <div className="container mx-auto py-4 text-center">
                <p>
                    © {new Date().getFullYear()} MovieHub. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
