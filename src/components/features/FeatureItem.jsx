function FeatureItem({ feature }) {
  const Icon = feature.icon;

  return (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
      <Icon className="w-10 h-10 text-emerald-600 mb-4" />

      <h3 className="font-semibold text-lg">
        {feature.title}
      </h3>

      <p className="text-gray-500 text-sm mt-2">
        {feature.description}
      </p>
    </div>
  );
}
export default FeatureItem;