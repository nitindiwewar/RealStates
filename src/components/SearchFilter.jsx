import { Building, RotateCcw } from 'lucide-react';
import { propertyTypes } from '../data/properties';

function SearchFilter({ filters, onFilterChange, onReset, totalCount }) {
  const hasActiveFilter =
    filters.status !== 'all' || filters.type !== '' || filters.saved === '1';

  return (
    <div className="flex flex-col items-center justify-center text-center gap-3.5 pb-6.5 mb-8 border-b border-paper-200">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="inline-flex bg-paper-100 p-1 rounded-lg gap-1">
          {[
            { value: 'all', label: 'All Status' },
            { value: 'buy', label: 'For Sale' },
            { value: 'rent', label: 'For Rent' }
          ].map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={`px-4 py-2 rounded-md text-sm font-semibold cursor-pointer transition-all ${
                filters.status === tab.value
                  ? 'bg-brand-900 text-white'
                  : 'text-paper-600 hover:text-brand-900'
              }`}
              onClick={() => onFilterChange('status', tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-auto sm:min-w-[210px]">
          <Building
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-700 pointer-events-none"
          />
          <select
            id="filter-type"
            aria-label="Type of Property"
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-paper-300 bg-white text-paper-900 text-sm focus:outline-none focus:border-brand-800"
            value={filters.type}
            onChange={(e) => onFilterChange('type', e.target.value)}
          >
            <option value="">All Property Types</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilter && (
          <button
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-paper-300 text-brand-900 text-sm font-semibold hover:bg-brand-50 cursor-pointer transition-all"
            onClick={onReset}
          >
            <RotateCcw size={15} />
            Reset
          </button>
        )}
      </div>

      {typeof totalCount === 'number' && (
        <p className="text-sm text-paper-600">
          Showing <strong className="text-brand-900">{totalCount}</strong>{' '}
          {totalCount === 1 ? 'project' : 'projects'}
        </p>
      )}
    </div>
  );
}

export default SearchFilter;
