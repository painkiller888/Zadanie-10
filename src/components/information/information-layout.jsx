 import PropTypes from "prop-types";
function InformationLayout ({information}) {
return (
    <div>{information}</div>
)
}
export default InformationLayout

InformationLayout.propTypes = {
	information: PropTypes.string,
};
