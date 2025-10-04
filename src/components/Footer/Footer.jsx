const Footer = () => {
  return (
    <div>
      <div className="md:flex justify-around mt-40">
        <div className="flex-2  ">
          <h2 className="mb-10 text-2xl font-bold">React Clothing</h2>
          <p className="text-[#595959] text-lg">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s
          </p>
        </div>
        <div className="flex-1 ">
          <div className="md:flex justify-center">
            <div>
              <h4 className="font-semibold text-[22px] text-[#5A5A5A] mb-10">
                Company
              </h4>
              <ul>
                <li className="cursor-pointer text-[#595959] text-lg">Home</li>
                <li className="cursor-pointer text-[#595959] text-lg mt-2">
                  About
                </li>
                <li className="cursor-pointer text-[#595959] text-lg mt-2">
                  Delivery
                </li>
                <li className="cursor-pointer text-[#595959] text-lg mt-2">
                  Policy
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex-1 ">
          <h4 className="font-semibold text-[22px] text-[#5A5A5A] mb-10">
            Get In Touch
          </h4>
          <p className="text-[#595959] text-lg mb-2">+880 15437 436599</p>
          <p className="text-[#595959] text-lg">robiul99@gmail.com</p>
        </div>
      </div>
      <div>
        <hr className="w-full border-t-1 border-slate-300 mt-10" />
        <p className="text-center text-[#565656] text-lg my-8">
          Copyright 2024 © GreatStack.dev - All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
