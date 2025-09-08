import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchCampers,
  selectCampers,
  selectLoading,
  selectError,
} from '../../redux/campersSlice';
import {
  selectLocation,
  selectEquipment,
  selectVehicleType,
  setLocation,
  toggleEquipment,
  toggleVehicleType,
  clearFilters,
} from '../../redux/filtersSlice';

import TruckCard from '../../components/TruckCard/TruckCard';
import FilterButton from '../../components/FilterButton/FilterButton';
import Loader from '../../components/Loader/Loader';
import styles from './CatalogPage.module.css';

const equipmentOptions = [
  { icon: 'icon-wind', label: 'AC', key: 'AC' },
  { icon: 'icon-diagram', label: 'Automatic', key: 'automatic' },
  { icon: 'icon-cup-hot', label: 'Kitchen', key: 'kitchen' },
  { icon: 'icon-tv', label: 'TV', key: 'TV' },
  { icon: 'icon-shower', label: 'Bathroom', key: 'bathroom' },
];

const vehicleOptions = [
  { icon: 'icon-grid-big', label: 'Van', key: 'panelTruck' },
  { icon: 'icon-grid', label: 'Fully Integrated', key: 'fullyIntegrated' },
  { icon: 'icon-grid-small', label: 'Alcove', key: 'alcove' },
];

const CatalogPage = () => {
  const dispatch = useDispatch();
  const campers = useSelector(selectCampers);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const locationQuery = useSelector(selectLocation);
  const selectedEquipment = useSelector(selectEquipment);
  const selectedTypes = useSelector(selectVehicleType);

  const [filtered, setFiltered] = useState([]);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    dispatch(fetchCampers());
  }, [dispatch]);

  const handleToggleEquipment = key => {
    dispatch(toggleEquipment(key));
  };

  const handleToggleType = key => {
    dispatch(toggleVehicleType(key));
  };

  const handleLocationChange = e => {
    const value = e.target.value;
    dispatch(setLocation(value));
  };

  const handleSearch = useCallback(() => {
    const safeCampers = Array.isArray(campers) ? campers : [];
    if (safeCampers.length === 0) {
      return;
    }

    let result = [...safeCampers];

    if (locationQuery.trim()) {
      result = result.filter(camper => {
        if (!camper.location) return false;
        return camper.location
          .toLowerCase()
          .includes(locationQuery.toLowerCase());
      });
    }

    if (selectedEquipment.length > 0) {
      result = result.filter(camper =>
        selectedEquipment.every(key => {
          if (key === 'automatic') {
            return camper.transmission === 'automatic';
          }
          return camper[key];
        })
      );
    }

    if (selectedTypes.length > 0) {
      result = result.filter(camper => selectedTypes.includes(camper.form));
    }

    console.log('Search results:', {
      locationQuery,
      selectedEquipment,
      selectedTypes,
      originalCount: safeCampers.length,
      filteredCount: result.length,
      result
    });

    setFiltered(result);
    setVisibleCount(4);
  }, [campers, locationQuery, selectedEquipment, selectedTypes]);

  const safeCampers = Array.isArray(campers) ? campers : [];
  const safeFiltered = Array.isArray(filtered) ? filtered : [];

  const hasActiveFilters =
    locationQuery.trim() ||
    selectedEquipment.length > 0 ||
    selectedTypes.length > 0;

  useEffect(() => {
    if (campers.length > 0 && filtered.length === 0 && !hasActiveFilters) {
      setFiltered(campers);
    }
  }, [campers, filtered.length, hasActiveFilters]);

  const handleClearFilters = () => {
    dispatch(clearFilters());
    setFiltered([]);
    setVisibleCount(4);
  };
  const allResults = hasActiveFilters ? safeFiltered : safeCampers;
  const displayedCampers = allResults.slice(0, visibleCount);
  const hasMore = allResults.length > visibleCount;

  return (
    <div className={styles.container}>
      <aside className={styles.filters}>
        <p className={styles.locationTitle}>Location</p>
        <div className={styles.inputContainer}>
          <svg className={styles.inputIcon} width='20' height='20'>
            <use xlinkHref='/sprite.svg#icon-map-location' />
          </svg>
          <input
            type='text'
            placeholder='City'
            value={locationQuery}
            onChange={handleLocationChange}
            className={styles.input}
          />
        </div>

        <div className={styles.filtersHeader}>
          <p className={styles.filtersTitle}>Filters</p>
          <div className={styles.resultsInfo}>
            <span className={styles.resultsCount}>
              {allResults.length} trucks
            </span>
          </div>
        </div>

        <p className={styles.filterTitle}>Vehicle equipment</p>
        <div className={styles.filterGroup}>
          {equipmentOptions.map(({ icon, label, key }) => (
            <FilterButton
              key={key}
              icon={icon}
              label={label}
              isActive={selectedEquipment.includes(key)}
              onClick={() => handleToggleEquipment(key)}
            />
          ))}
        </div>

        <p className={styles.filterTitle}>Vehicle type</p>
        <div className={styles.filterGroup}>
          {vehicleOptions.map(({ icon, label, key }) => (
            <FilterButton
              key={key}
              icon={icon}
              label={label}
              isActive={selectedTypes.includes(key)}
              onClick={() => handleToggleType(key)}
            />
          ))}
        </div>

        <div className={styles.buttonGroup}>
          <button className={styles.searchButton} onClick={handleSearch}>
            Search
          </button>
          <button className={styles.clearButton} onClick={handleClearFilters}>
            Clear
          </button>
        </div>
      </aside>

      <section className={styles.results}>
        {loading && <Loader />}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}

        <div className={styles.resultsList}>
          {displayedCampers.length > 0
            ? displayedCampers.map(camper => (
                <TruckCard key={camper.id} camper={camper} />
              ))
            : !loading && <p className={styles.noResults}>No campers found. Try adjusting your filters.</p>}
        </div>

        {hasMore && (
          <div className={styles.loadMoreWrapper}>
            <button
              className={styles.loadMoreButton}
              onClick={() => setVisibleCount(prev => prev + 4)}
            >
              Load more
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default CatalogPage;
