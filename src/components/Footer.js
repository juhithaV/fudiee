

function Footer() {

    const footerStyles = {
        footer: {
            backgroundColor: "#f97316",
            width: "100vw",
            height: "10vh",
        },
        section: {
            width: "50px",
            height: "30px",
            backgroundColor: "white",
            borderRadius: "1rem"
        }
    }

    return (
        <div className="Footer" style={footerStyles.footer}>
            <div className="title">

                    <span>
                        Fudiee
                    </span>
                    {/* <div style={footerStyles.section}>

                    </div>
                    <div style={footerStyles.section}>

                    </div>
                    <div style={footerStyles.section}>

                    </div> */}

                <span>

                </span>
            </div>
        </div>
    )
}

export default Footer;

