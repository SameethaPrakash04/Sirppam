export default function TestimonialComponent() {

  const testimonials = [
    {
      id: 1,
      name: "Anitha",
      role: "Customer",
      message: "The cake was absolutely delicious and beautifully designed. Highly recommended!",
      imgPath:"https://i.pinimg.com/1200x/56/e1/b3/56e1b37c9c2e5d7b6d7de581ee653883.jpg"
    },
    {
      id: 2,
      name: "Rahul",
      role: "Regular Client",
      message: "Amazing service and on-time delivery. Will definitely order again.",
      imgPath:"https://i.pinimg.com/736x/fc/86/7d/fc867df822d70b9d78171c7e790f99c7.jpg"
    },
    {
      id: 3,
      name: "Priya",
      role: "Happy Customer",
      message: "Quality and taste were perfect. Everyone loved the cake!",
      imgPath:"https://i.pinimg.com/736x/6c/64/e4/6c64e4462331794c3b7392cf6875d5cf.jpg"
    }
  ];

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 text-uppercase fw-bold">Testimonials</h2>

      <div className="row">
        {testimonials.map((item) => (
          <div className="col-md-4 mb-4" key={item.id}>
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">

                {/* Profile Circle */}
                <div 
                  className="bg-secondary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                  style={{ width: "85px", height: "80px" }}
                >
                  <img src={`${item.imgPath}`}alt="" style={{ width: "90px", height: "80px" }} className="rounded-circle"  />
                </div>

                <p className="card-text">
                  "{item.message}"
                </p>

                <h6 className="mt-3 mb-0 fw-bold">
                  {item.name}
                </h6>
                <small className="text-muted">
                  {item.role}
                </small>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}




// export default function TestimonialComponent(){
//     return(
//         <>
//         <h1>TestimonialComponent</h1>
//         </>
//     )
// }