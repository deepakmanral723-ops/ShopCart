
export const Footer = () => {






    return (
        <>
            <section className="footerpart">
                <footer className="container">
                    <div className="footersection row">
                        <div className="col-md-4" id="first">
                            <ul>
                                <li>privacy policy</li>
                                <li>term and condition</li>
                                <li>about</li>
                            </ul>



                        </div>
                        <div className="col-md-4" id="second">
                            <h2>shopcart</h2>
                            <div className="ficon">
                                <i class="fa-brands fa-twitter"></i><i class="fa-brands fa-pinterest"></i><i class="fa-brands fa-instagram"></i>
                            </div>
                            <hr className="hrfooter"></hr>
                            <div className="inp">
                                <div>

                                </div>
                                <h5>weekly newsletter</h5>
                                <input placeholder="name@gmail.com"></input><button>subscribe</button>

                            </div>



                        </div>
                        <div className="col-md-4" id="third">
                            <ul>
                                <li>shipping info</li>
                                <li>return/exchange</li>
                                <li>contact</li>
                            </ul>
                        </div>


                    </div>


                </footer>

            </section>

        </>
    )
}