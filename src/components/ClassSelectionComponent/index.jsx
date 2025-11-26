import React, { useState, useMemo } from 'react';
import { Search, Check, X } from 'lucide-react';
import { CLASSES } from '../../utils/classes';

const ClassSelectionComponent = ({ onClassesSelected = () => {}, onNext = () => {} }) => {
  const [selectedClasses, setSelectedClasses] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClasses = useMemo(() => {
    const classesArray = Object.values(CLASSES);
    if (!searchTerm) return classesArray;
    return classesArray.filter(cls =>
      cls.displayName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const toggleClass = (classId) => {
    setSelectedClasses(prev => {
      const newSet = new Set(prev);
      if (newSet.has(classId)) {
        newSet.delete(classId);
      } else {
        newSet.add(classId);
      }
      return newSet;
    });
  };

  const toggleAll = () => {
    if (selectedClasses.size === filteredClasses.length) {
      setSelectedClasses(new Set());
    } else {
      setSelectedClasses(new Set(filteredClasses.map(cls => cls.displayName)));
    }
  };

  const handleNext = () => {
    const selectedClassNames = Array.from(selectedClasses);
    onClassesSelected(selectedClassNames);
    onNext();
  };

  const isAllSelected = selectedClasses.size === filteredClasses.length && filteredClasses.length > 0;
  const isIndeterminate = selectedClasses.size > 0 && selectedClasses.size < filteredClasses.length;

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4">
          <h1 className="text-4xl font-bold text-white mb-2">Select Classes</h1>
          <p className="text-slate-400 mb-4">Choose the object classes you want to detect</p>
        </div>

        <div className="bg-slate-800 mt-4 rounded-xl shadow-2xl overflow-hidden border border-slate-700">
          <div className="p-6 border-b border-slate-700">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search classes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-700 text-white placeholder-slate-400 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="px-6 py-4 border-b border-slate-700 bg-slate-750 hover:bg-slate-700/50 transition-colors">
            <label className="flex gap-3 items-center cursor-pointer group">
              <input
                type="checkbox"
                checked={isAllSelected}
                ref={input => {
                  if (input) input.indeterminate = isIndeterminate;
                }}
                onChange={toggleAll}
                className="w-5 h-5 rounded border-slate-500 text-blue-500 cursor-pointer accent-blue-500 transition-colors"
              />
              <span className="ml-3 text-white font-semibold group-hover:text-blue-400 transition-colors">
                {isAllSelected ? 'Deselect All' : 'Select All'}
              </span>
              <span className="ml-auto text-slate-400 text-sm font-medium">
                {selectedClasses.size} selected
              </span>
            </label>
          </div>

          <div className="p-6 max-h-96 overflow-y-auto">
            {filteredClasses.length > 0 ? (
              <div className="space-y-2">
                {filteredClasses.map(cls => (
                  <label
                    key={cls.displayName}
                    className="flex items-center gap-3 p-3 rounded-lg cursor-pointer bg-slate-700/30 hover:bg-slate-700/60 transition-all group border border-transparent hover:border-blue-500/30"
                  >
                    <input
                      type="checkbox"
                      checked={selectedClasses.has(cls.displayName)}
                      onChange={() => toggleClass(cls.displayName)}
                      className="w-5 h-5 rounded border-slate-500 text-blue-500 cursor-pointer accent-blue-500 transition-colors"
                    />
                    <span className="ml-3 capitalize text-slate-100 font-medium group-hover:text-white transition-colors">
                      {cls.displayName}
                    </span>
                  </label>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-400 text-lg">
                  No classes found matching "{searchTerm}"
                </p>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-slate-700 bg-slate-700/30 flex gap-3 flex-wrap">
            <button
              onClick={() => setSelectedClasses(new Set())}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all border border-slate-600 hover:border-slate-500 font-medium"
            >
              <X className="w-4 h-4" />
              Clear All
            </button>
            <button
              onClick={handleNext}
              disabled={selectedClasses.size === 0}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 disabled:from-slate-600 disabled:to-slate-600 disabled:cursor-not-allowed text-white rounded-lg transition-all font-semibold disabled:opacity-50"
            >
              <Check className="w-4 h-4" />
              Next ({selectedClasses.size} classes selected)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassSelectionComponent;