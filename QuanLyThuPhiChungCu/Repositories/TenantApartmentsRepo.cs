namespace QuanLyThuPhiChungCu.Repositories
{
    public class TenantApartmentsRepo : BaseRepo,ITenantApartmentsRepo
    {
        public TenantApartmentsRepo(IConfiguration configuration) : base(configuration)
        {
        }
    }
}
