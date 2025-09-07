import "./CustomIcon.css"
const CustomIcon = ({ isLoading, type }) => {
  //   if (isLoading) return <Spinner />;

  switch (type) {
    case "success":
      return (
        <img
          className="img-Toast"
          src="/images/home/ChefsSuggestion/167845c639fc99aca387dc7dbaefcef9.png"
        />
      );
    case "error":
      return (
        <img
          className="img-Toast"
          src="/images/iconToast/45b0631b9bd6d2110ce08915c162f433.png"
        />
      );
    case "warning":
      return <img className="img-Toast"
         src="/images/iconToast/d70ca5920b80a45ebef362e98f6fa3b1.png"
      />;
    case "info":
      return <img className="img-Toast"
         src="/images/iconToast/52f230f5cf2f476925b4c117789d3d4b.png"
      />;
    default:
      return <span></span>;
  }
};

export default CustomIcon;
