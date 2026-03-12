using QuanLyThuPhiChungCu.Model.DTOs;
using QuanLyThuPhiChungCu.Model.Nor;

namespace QuanLyThuPhiChungCu.Repositories
{
    public interface IApartmentsRepo
    {
        Task<IEnumerable<ApartmentWithTenantDto>> GetApartmentsWithTenantsAsync();
        
        // CRUD Methods
        Task<Apartments?> GetApartmentByIdAsync(long id);
        Task<IEnumerable<Apartments>> GetAllApartmentsAsync();
        Task<long> CreateApartmentAsync(Apartments apartment);
        Task<int> UpdateApartmentAsync(Apartments apartment, long id);
        Task<int> DeleteApartmentAsync(long id);
    }
}
