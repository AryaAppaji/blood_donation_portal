import { Fragment } from "react";
import Footer from "../components/Footer";
import donation from "../assets/donation.png";
import GroupCard from "../components/GroupCard";
import Navbar from "../components/Navbar";

export default function IndexPage() {
  const groups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  return (
    <Fragment>
        <Navbar></Navbar>
        <img
            src={donation}
            alt="Donation"
            className="d-block mx-auto img-fluid mb-4"
        />

        <div className="row mx-4">
            {groups.map(group => (
            <div key={group} className="col-12 col-sm-6 col-md-3 mb-3">
                <GroupCard group={group} />
            </div>
            ))}
        </div>
      <Footer />
    </Fragment>
  );
}
