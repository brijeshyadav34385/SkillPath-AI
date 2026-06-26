function FeatureCard({ title, desc }) {
    return (
        <div className="bg-white shadow p-5 rounded">
            <h2 className="font-bold text-xl">
                {title}
            </h2>
            <p>
                {desc}
            </p>
        </div>
    )
}

export default FeatureCard;