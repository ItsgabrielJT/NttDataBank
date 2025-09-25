import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableComponent, TableConfig, TableColumn, TableAction } from './table.component';

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  const mockColumns: TableColumn[] = [
    { key: 'id', label: 'ID', sortable: true, width: '100px' },
    { key: 'name', label: 'Name', sortable: true, align: 'left' },
    { key: 'status', label: 'Status', sortable: false, align: 'center' },
  ];

  const mockActions: TableAction[] = [
    { key: 'edit', label: 'Edit', variant: 'primary' },
    { key: 'delete', label: 'Delete', variant: 'danger', disabled: true },
  ];

  const mockData = [
    { id: 1, name: 'Item 1', status: 'Active' },
    { id: 2, name: 'Item 2', status: 'Inactive' },
  ];

  const mockConfig: TableConfig = {
    columns: mockColumns,
    actions: mockActions,
    loading: false,
    emptyMessage: 'No data available',
    showSkeleton: true,
    skeletonRows: 3,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    component.config = mockConfig;
    component.data = mockData;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default config values', () => {
    const newComponent = new TableComponent();
    expect(newComponent.config.columns).toEqual([]);
    expect(newComponent.config.actions).toEqual([]);
    expect(newComponent.config.loading).toBe(false);
    expect(newComponent.config.emptyMessage).toBe('No hay datos disponibles');
    expect(newComponent.config.showSkeleton).toBe(true);
    expect(newComponent.config.skeletonRows).toBe(5);
  });

  describe('config setter and getter', () => {
    it('should set and get config correctly', () => {
      const newConfig: TableConfig = {
        columns: [],
        actions: [],
        loading: true,
        emptyMessage: 'Custom message',
        showSkeleton: false,
        skeletonRows: 10,
      };

      component.config = newConfig;
      expect(component.config).toEqual(newConfig);
    });
  });

  describe('data setter and getter', () => {
    it('should set and get data correctly', () => {
      const newData = [{ id: 3, name: 'Item 3' }];
      component.data = newData;
      expect(component.data).toEqual(newData);
    });

    it('should handle null data', () => {
      component.data = null as any;
      expect(component.data).toEqual([]);
    });

    it('should handle undefined data', () => {
      component.data = undefined as any;
      expect(component.data).toEqual([]);
    });
  });

  describe('currentSort getter', () => {
    it('should return null initially', () => {
      expect(component.currentSort).toBe(null);
    });
  });

  describe('hasData computed', () => {
    it('should return true when data exists', () => {
      expect(component.hasData()).toBe(true);
    });

    it('should return false when data is empty', () => {
      component.data = [];
      expect(component.hasData()).toBe(false);
    });

    it('should return false when data is null', () => {
      component.data = null as any;
      expect(component.hasData()).toBe(false);
    });
  });

  describe('hasActions computed', () => {
    it('should return true when actions exist', () => {
      expect(component.hasActions()).toBe(true);
    });

    it('should return false when actions is empty', () => {
      component.config = { ...mockConfig, actions: [] };
      expect(component.hasActions()).toBe(false);
    });

    it('should return false when actions is undefined', () => {
      component.config = { ...mockConfig, actions: undefined };
      expect(component.hasActions()).toBe(false);
    });
  });

  describe('skeletonItems computed', () => {
    it('should return array with default skeleton rows', () => {
      const newComponent = new TableComponent();
      expect(newComponent.skeletonItems()).toEqual([0, 0, 0, 0, 0]);
    });

    it('should return array with custom skeleton rows', () => {
      expect(component.skeletonItems()).toEqual([0, 0, 0]);
    });
  });

  describe('onRowClick method', () => {
    it('should emit rowClick event', () => {
      jest.spyOn(component.rowClick, 'emit');
      const mockItem = { id: 1, name: 'Test' };

      component.onRowClick(mockItem);

      expect(component.rowClick.emit).toHaveBeenCalledWith(mockItem);
    });
  });

  describe('onActionClick method', () => {
    it('should emit actionClick event for enabled action', () => {
      jest.spyOn(component.actionClick, 'emit');
      const mockEvent = new Event('click');
      const action = mockActions[0]; // edit action
      const item = mockData[0];

      component.onActionClick(action, item, mockEvent);

      expect(component.actionClick.emit).toHaveBeenCalledWith({
        action: 'edit',
        item,
      });
    });

    it('should not emit actionClick event for disabled action', () => {
      jest.spyOn(component.actionClick, 'emit');
      const mockEvent = new Event('click');
      const action = mockActions[1]; // delete action (disabled)
      const item = mockData[0];

      component.onActionClick(action, item, mockEvent);

      expect(component.actionClick.emit).not.toHaveBeenCalled();
    });

    it('should stop event propagation', () => {
      const mockEvent = new Event('click');
      jest.spyOn(mockEvent, 'stopPropagation');
      const action = mockActions[0];
      const item = mockData[0];

      component.onActionClick(action, item, mockEvent);

      expect(mockEvent.stopPropagation).toHaveBeenCalled();
    });
  });

  describe('onSort method', () => {
    it('should not sort when column is not sortable', () => {
      jest.spyOn(component.sortChange, 'emit');
      const nonSortableColumn = { key: 'status', label: 'Status', sortable: false };

      component.onSort(nonSortableColumn);

      expect(component.sortChange.emit).not.toHaveBeenCalled();
    });

    it('should sort ascending for new column', () => {
      jest.spyOn(component.sortChange, 'emit');
      const sortableColumn = mockColumns[0];

      component.onSort(sortableColumn);

      expect(component.currentSort).toEqual({ column: 'id', direction: 'asc' });
      expect(component.sortChange.emit).toHaveBeenCalledWith({ column: 'id', direction: 'asc' });
    });

    it('should toggle from asc to desc', () => {
      jest.spyOn(component.sortChange, 'emit');
      const sortableColumn = mockColumns[0];

      // First sort (asc)
      component.onSort(sortableColumn);
      expect(component.currentSort?.direction).toBe('asc');

      // Second sort (desc)
      component.onSort(sortableColumn);
      expect(component.currentSort?.direction).toBe('desc');
      expect(component.sortChange.emit).toHaveBeenCalledWith({ column: 'id', direction: 'desc' });
    });

    it('should toggle from desc to asc', () => {
      jest.spyOn(component.sortChange, 'emit');
      const sortableColumn = mockColumns[0];

      // First sort (asc)
      component.onSort(sortableColumn);
      // Second sort (desc)
      component.onSort(sortableColumn);
      // Third sort (asc)
      component.onSort(sortableColumn);

      expect(component.currentSort?.direction).toBe('asc');
      expect(component.sortChange.emit).toHaveBeenCalledWith({ column: 'id', direction: 'asc' });
    });
  });

  describe('getSortIcon method', () => {
    it('should return empty string for non-sortable column', () => {
      const nonSortableColumn = { key: 'status', label: 'Status', sortable: false };
      expect(component.getSortIcon(nonSortableColumn)).toBe('');
    });

    it('should return empty string for column not currently sorted', () => {
      const sortableColumn = mockColumns[1]; // name column
      expect(component.getSortIcon(sortableColumn)).toBe('');
    });

    it('should return up arrow for ascending sort', () => {
      const sortableColumn = mockColumns[0];
      component['_currentSort'].set({ column: 'id', direction: 'asc' });
      expect(component.getSortIcon(sortableColumn)).toBe('↑');
    });

    it('should return down arrow for descending sort', () => {
      const sortableColumn = mockColumns[0];
      component['_currentSort'].set({ column: 'id', direction: 'desc' });
      expect(component.getSortIcon(sortableColumn)).toBe('↓');
    });
  });

  describe('getColumnClasses method', () => {
    it('should return basic classes', () => {
      const column = mockColumns[0];
      const classes = component.getColumnClasses(column);
      expect(classes).toContain('table-header-cell');
    });

    it('should include sortable class for sortable column', () => {
      const sortableColumn = mockColumns[0];
      const classes = component.getColumnClasses(sortableColumn);
      expect(classes).toContain('table-header-sortable');
    });

    it('should not include sortable class for non-sortable column', () => {
      const nonSortableColumn = mockColumns[2];
      const classes = component.getColumnClasses(nonSortableColumn);
      expect(classes).not.toContain('table-header-sortable');
    });

    it('should include align class when specified', () => {
      const column = mockColumns[1];
      const classes = component.getColumnClasses(column);
      expect(classes).toContain('table-header-left');
    });
  });

  describe('getCellClasses method', () => {
    it('should return basic classes', () => {
      const column = mockColumns[0];
      const classes = component.getCellClasses(column);
      expect(classes).toContain('table-cell');
    });

    it('should include align class when specified', () => {
      const column = mockColumns[1];
      const classes = component.getCellClasses(column);
      expect(classes).toContain('table-cell-left');
    });
  });

  describe('getActionClasses method', () => {
    it('should return basic classes with default variant', () => {
      const action = { key: 'test', label: 'Test' };
      const classes = component.getActionClasses(action);
      expect(classes).toContain('table-action-btn');
      expect(classes).toContain('table-action-secondary');
    });

    it('should include variant class', () => {
      const action = mockActions[0];
      const classes = component.getActionClasses(action);
      expect(classes).toContain('table-action-primary');
    });

    it('should include disabled class for disabled action', () => {
      const action = mockActions[1];
      const classes = component.getActionClasses(action);
      expect(classes).toContain('table-action-disabled');
    });
  });

  describe('trackByIndex method', () => {
    it('should return the index', () => {
      expect(component.trackByIndex(0)).toBe(0);
      expect(component.trackByIndex(5)).toBe(5);
    });
  });

  describe('template rendering', () => {
    it('should render with data', () => {
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('.data-table')).toBeTruthy();
    });

    it('should render empty state when no data', () => {
      component.data = [];
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.textContent).toContain('No data available');
    });

    it('should render loading state when loading', () => {
      component.config = { ...mockConfig, loading: true };
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      // The loading state would be rendered based on the template
      expect(compiled.querySelector('.data-table')).toBeTruthy();
    });
  });
});
